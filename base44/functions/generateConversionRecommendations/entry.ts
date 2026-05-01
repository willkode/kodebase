import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only: analyzes recent conversion data with an LLM and creates CIRecommendation records.
// Optionally emails the admin if urgent items are produced.
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    const isScheduled = req.headers.get('x-base44-automation') === 'true';
    if (!isScheduled && (!user || user.role !== 'admin')) {
      return Response.json({ error: 'forbidden' }, { status: 403 });
    }

    let body = {};
    if (req.method === 'POST') { try { body = await req.json(); } catch { /* noop */ } }
    const days = Math.max(1, Math.min(90, parseInt(body.days || 7, 10)));
    const triggeredBy = isScheduled ? 'schedule' : (user?.email || 'manual');
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

    // Pull settings + recent data
    const [settingsArr, events, sessions, goals, funnels] = await Promise.all([
      base44.asServiceRole.entities.CISettings.list('-created_date', 1).catch(() => []),
      base44.asServiceRole.entities.UserEvent.filter({ created_date: { $gte: since } }, '-created_date', 8000).catch(() => []),
      base44.asServiceRole.entities.UserSession.filter({ created_date: { $gte: since } }, '-created_date', 5000).catch(() => []),
      base44.asServiceRole.entities.ConversionGoal.filter({ active: true }, '-created_date', 50).catch(() => []),
      base44.asServiceRole.entities.FunnelDefinition.filter({ active: true }, '-created_date', 20).catch(() => []),
    ]);

    const settings = settingsArr[0] || {};
    const ignored = new Set((settings.ignored_pages || []).map((p) => p.trim()));
    const important = new Set((settings.important_pages || []).map((p) => p.trim()));

    // Aggregate per-page metrics (compact summary for the LLM)
    const pageMap = new Map();
    const ensure = (path) => {
      if (!pageMap.has(path)) {
        pageMap.set(path, {
          path,
          views: 0,
          visitors: new Set(),
          cta: 0,
          form_starts: 0,
          form_submits: 0,
          time_samples: [],
          scroll_50: 0,
        });
      }
      return pageMap.get(path);
    };

    for (const e of events) {
      const path = e.page_path || '/';
      if (ignored.has(path)) continue;
      const b = ensure(path);
      if (e.event_type === 'page_view') {
        b.views += 1;
        if (e.anonymous_id) b.visitors.add(e.anonymous_id);
      } else if (e.event_type === 'cta_click') b.cta += 1;
      else if (e.event_type === 'form_start') b.form_starts += 1;
      else if (e.event_type === 'form_submit') b.form_submits += 1;
      else if (e.event_type === 'scroll_depth' && e.metadata?.percent === 50) b.scroll_50 += 1;
      else if (e.event_type === 'time_on_page' && typeof e.metadata?.seconds === 'number') b.time_samples.push(e.metadata.seconds);
    }

    // Bounces from sessions
    const bounceMap = new Map();
    for (const s of sessions) {
      if (!s.first_page) continue;
      const cur = bounceMap.get(s.first_page) || { first: 0, bounces: 0 };
      cur.first += 1;
      if ((s.page_count || 0) <= 1) cur.bounces += 1;
      bounceMap.set(s.first_page, cur);
    }

    const pages = [...pageMap.values()]
      .map((p) => {
        const avgTime = p.time_samples.length
          ? Math.round(p.time_samples.reduce((a, b) => a + b, 0) / p.time_samples.length)
          : 0;
        const bd = bounceMap.get(p.path) || { first: 0, bounces: 0 };
        const bounceRate = bd.first ? +(((bd.bounces / bd.first) * 100).toFixed(1)) : 0;
        const conv = p.views ? +(((p.form_submits / p.views) * 100).toFixed(2)) : 0;
        const ctaRate = p.views ? +(((p.cta / p.views) * 100).toFixed(2)) : 0;
        return {
          path: p.path,
          important: important.has(p.path),
          views: p.views,
          unique_visitors: p.visitors.size,
          cta_clicks: p.cta,
          cta_rate_pct: ctaRate,
          form_starts: p.form_starts,
          form_submits: p.form_submits,
          conversion_rate_pct: conv,
          bounce_rate_pct: bounceRate,
          avg_time_seconds: avgTime,
          scroll_50_count: p.scroll_50,
        };
      })
      .filter((p) => p.views >= 5 || p.important)
      .sort((a, b) => b.views - a.views)
      .slice(0, 25);

    // Quick funnel summary (start/end only — keeps prompt small)
    const funnelSummary = funnels.slice(0, 5).map((f) => ({
      id: f.id,
      name: f.name,
      step_count: f.steps?.length || 0,
      first_step: f.steps?.[0]?.label || null,
      last_step: f.steps?.[f.steps.length - 1]?.label || null,
    }));

    const goalSummary = goals.slice(0, 10).map((g) => ({
      name: g.name,
      type: g.goal_type,
      target_page: g.target_page_url || null,
      target_event_type: g.target_event_type || null,
    }));

    if (pages.length === 0) {
      return Response.json({ ok: true, created: 0, reason: 'not_enough_data' });
    }

    // LLM analysis
    const prompt = `You are a conversion-rate-optimization analyst for a Base44 web app called KodeBase.
Analyze the following ${days}-day analytics snapshot and produce 3-7 prioritized recommendations.

Each recommendation must be specific, evidence-based, and actionable.
Use only the data provided — do not invent metrics.
Prefer recommendations tied to a specific page when possible.
Focus on the highest-impact wins first (high traffic + low conversion, high bounce, weak CTA performance, funnel drop-offs, etc.).

Pages (top by views):
${JSON.stringify(pages, null, 2)}

Active funnels:
${JSON.stringify(funnelSummary, null, 2)}

Active conversion goals:
${JSON.stringify(goalSummary, null, 2)}

Return JSON only.`;

    const schema = {
      type: 'object',
      properties: {
        recommendations: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              summary: { type: 'string' },
              category: {
                type: 'string',
                enum: ['page_optimization', 'cta_improvement', 'funnel_fix', 'traffic_quality', 'content_gap', 'conversion_lift', 'technical_issue', 'general'],
              },
              priority: { type: 'string', enum: ['urgent', 'high', 'medium', 'low'] },
              impact_estimate: { type: 'string', enum: ['high', 'medium', 'low'] },
              effort_estimate: { type: 'string', enum: ['high', 'medium', 'low'] },
              target_page_path: { type: 'string' },
              evidence: { type: 'array', items: { type: 'string' } },
              suggested_actions: { type: 'array', items: { type: 'string' } },
            },
            required: ['title', 'summary', 'category', 'priority', 'evidence', 'suggested_actions'],
          },
        },
      },
      required: ['recommendations'],
    };

    const llm = await base44.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: schema,
    });

    const items = Array.isArray(llm?.recommendations) ? llm.recommendations : [];
    const batchId = `cir_${Date.now()}`;

    const records = items.slice(0, 10).map((r) => ({
      title: String(r.title || '').slice(0, 200),
      summary: String(r.summary || ''),
      category: r.category || 'general',
      priority: r.priority || 'medium',
      impact_estimate: r.impact_estimate || 'medium',
      effort_estimate: r.effort_estimate || 'medium',
      target_page_path: r.target_page_path || '',
      evidence: Array.isArray(r.evidence) ? r.evidence.slice(0, 8) : [],
      suggested_actions: Array.isArray(r.suggested_actions) ? r.suggested_actions.slice(0, 8) : [],
      status: 'new',
      analysis_window_days: days,
      generation_batch_id: batchId,
      model_used: 'automatic',
    }));

    let created = 0;
    if (records.length > 0) {
      await base44.asServiceRole.entities.CIRecommendation.bulkCreate(records);
      created = records.length;
    }

    // Optional notification on urgent items
    const urgent = records.filter((r) => r.priority === 'urgent');
    if (urgent.length > 0 && settings.notify_email && settings.notify_on_urgent !== false) {
      const list = urgent.map((u) => `<li><strong>${u.title}</strong> — ${u.summary}</li>`).join('');
      const html = `
        <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#0a0e17;padding:24px;color:#e5e7eb;">
          <div style="max-width:640px;margin:0 auto;background:#111827;border:1px solid #1f2937;border-radius:12px;padding:24px;">
            <h2 style="color:#fff;margin:0 0 8px;">${urgent.length} urgent conversion recommendation${urgent.length === 1 ? '' : 's'}</h2>
            <p style="color:#9ca3af;margin:0 0 16px;">From the last ${days}-day analysis (${triggeredBy}).</p>
            <ul style="color:#e5e7eb;line-height:1.6;">${list}</ul>
            <p style="margin-top:16px;"><a href="https://kodebase.us/admin/conversion-intelligence/recommendations" style="color:#f87171;">View all recommendations →</a></p>
          </div>
        </div>`;
      await base44.integrations.Core.SendEmail({
        to: settings.notify_email,
        subject: `[KodeBase CI] ${urgent.length} urgent recommendation${urgent.length === 1 ? '' : 's'}`,
        body: html,
        from_name: 'KodeBase Conversion Intelligence',
      }).catch(() => { /* non-blocking */ });
    }

    return Response.json({
      ok: true,
      created,
      batch_id: batchId,
      analyzed_pages: pages.length,
      window_days: days,
      triggered_by: triggeredBy,
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});