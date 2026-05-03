import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only: analyzes recent conversion data with an LLM and creates CIRecommendation records.
// Each recommendation is specific, business-aware, evidence-based, and actionable.
// Includes server-side dedupe + merge.
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch(() => null);
    const isScheduled = req.headers.get('x-base44-automation') === 'true';
    if (!isScheduled && (!user || user.role !== 'admin')) {
      return Response.json({ error: 'forbidden' }, { status: 403 });
    }

    let body = {};
    if (req.method === 'POST') { try { body = await req.json(); } catch { /* noop */ } }
    const days = Math.max(1, Math.min(90, parseInt(body.days || 7, 10)));
    const triggeredBy = isScheduled ? 'schedule' : (user?.email || 'manual');
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

    // Pull settings + recent data + open existing recs (for dedupe)
    const [settingsArr, events, sessions, goals, funnels, openRecs] = await Promise.all([
      base44.asServiceRole.entities.CISettings.list('-created_date', 1).catch(() => []),
      base44.asServiceRole.entities.UserEvent.filter({ created_date: { $gte: since } }, '-created_date', 8000).catch(() => []),
      base44.asServiceRole.entities.UserSession.filter({ created_date: { $gte: since } }, '-created_date', 5000).catch(() => []),
      base44.asServiceRole.entities.ConversionGoal.filter({ active: true }, '-created_date', 50).catch(() => []),
      base44.asServiceRole.entities.FunnelDefinition.filter({ active: true }, '-created_date', 20).catch(() => []),
      base44.asServiceRole.entities.CIRecommendation
        .filter({ status: { $in: ['new', 'acknowledged'] } }, '-created_date', 200)
        .catch(() => []),
    ]);

    const settings = settingsArr[0] || {};
    const ignored = new Set((settings.ignored_pages || []).map((p) => p.trim()));
    const important = new Set((settings.important_pages || []).map((p) => p.trim()));
    const trackedProducts = settings.tracked_products || [];
    const trackedServices = settings.tracked_services || [];

    // Aggregate per-page and per-language metrics (compact summary for the LLM)
    const pageMap = new Map();
    const languagePageMap = new Map();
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
          top_ctas: {},
          languages: {},
        });
      }
      return pageMap.get(path);
    };
    const ensureLanguagePage = (path, lang) => {
      const key = `${path}::${lang}`;
      if (!languagePageMap.has(key)) {
        languagePageMap.set(key, {
          path,
          language: lang,
          views: 0,
          visitors: new Set(),
          conversions: 0,
        });
      }
      return languagePageMap.get(key);
    };

    for (const e of events) {
      const path = e.page_path || '/';
      const lang = e.language || 'en';
      if (ignored.has(path)) continue;
      const b = ensure(path);
      const lp = ensureLanguagePage(path, lang);
      
      if (e.event_type === 'page_view') {
        b.views += 1;
        lp.views += 1;
        if (e.anonymous_id) {
          b.visitors.add(e.anonymous_id);
          lp.visitors.add(e.anonymous_id);
        }
        if (!b.languages[lang]) b.languages[lang] = 0;
        b.languages[lang] += 1;
      } else if (e.event_type === 'cta_click') {
        b.cta += 1;
        const label = (e.event_name || 'cta').slice(0, 60);
        b.top_ctas[label] = (b.top_ctas[label] || 0) + 1;
      } else if (e.event_type === 'form_start') b.form_starts += 1;
      else if (e.event_type === 'form_submit') {
        b.form_submits += 1;
        lp.conversions += 1;
      }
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
        const topCtas = Object.entries(p.top_ctas)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 3)
          .map(([label, count]) => ({ label, count }));
        return {
          path: p.path,
          important: important.has(p.path),
          views: p.views,
          unique_visitors: p.visitors.size,
          cta_clicks: p.cta,
          cta_rate_pct: ctaRate,
          top_ctas: topCtas,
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

    // Language summary for analysis
    const languageSummary = [...languagePageMap.values()]
      .reduce((acc, lp) => {
        if (!acc[lp.language]) {
          acc[lp.language] = { views: 0, visitors: new Set(), conversions: 0, pages: [] };
        }
        acc[lp.language].views += lp.views;
        acc[lp.language].conversions += lp.conversions;
        lp.visitors.forEach((v) => acc[lp.language].visitors.add(v));
        acc[lp.language].pages.push(lp.path);
        return acc;
      }, {});

    const languageStats = Object.entries(languageSummary).map(([lang, data]) => ({
      language: lang,
      views: data.views,
      unique_visitors: data.visitors.size,
      conversions: data.conversions,
      conversion_rate: data.views ? +((data.conversions / data.views) * 100).toFixed(2) : 0,
      pages_with_traffic: [...new Set(data.pages)].length,
    }));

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

    // Existing open recs for dedupe context
    const openSummary = openRecs.slice(0, 50).map((r) => ({
      title: r.title,
      target_page_path: r.target_page_path || '',
      category: r.category,
      status: r.status,
    }));

    // ----- LLM ANALYSIS -----
    const prompt = `You are a senior CRO (Conversion Rate Optimization) analyst working for KodeBase, a Base44 web app run by Will Kode that sells services and prompt packages.

Your job is to analyze the last ${days} days of site analytics and produce a SHORT list of HIGH-QUALITY, business-specific recommendations the admin can actually act on.

IMPORTANT: Pay special attention to language-specific performance. If certain languages show significantly lower conversion rates than others, flag this as a high-priority issue. Recommend language-specific optimizations or content improvements.

============================================================
QUALITY BAR (CRITICAL)
============================================================

Every recommendation MUST be:
1. SPECIFIC — tied to an actual page, CTA label, or funnel step from the data below
2. EVIDENCE-BASED — every claim must reference a real metric from the data (e.g. "95% bounce rate on /services/kode-sessions with 412 visitors")
3. BUSINESS-AWARE — when relevant, tie the recommendation to a tracked product or service the admin sells
4. ACTIONABLE — the admin should know exactly what to do next (one concrete next step)

Do NOT generate generic advice ("improve your CTAs", "add testimonials"). Every recommendation must reference real numbers.

============================================================
REQUIRED FIELDS PER RECOMMENDATION
============================================================

For each recommendation include ALL of these:

- title: short, specific, mentions the page or CTA (max 90 chars)
- summary: one-paragraph plain-language explanation
- category: one of [page_optimization, cta_improvement, funnel_fix, traffic_quality, content_gap, conversion_lift, technical_issue, general]
- priority: urgent | high | medium | low
- impact_estimate: high | medium | low
- effort_estimate: high | medium | low
- target_page_path: the exact path affected (or "" if multi-page)
- user_behavior: the observed pattern (e.g. "Visitors scroll past 50% but only 1.2% click any CTA")
- conversion_problem: the likely root cause
- suggested_fix: the concrete change
- why_it_helps: the CRO reason this fix should work
- supports_offer: which product or service this supports (must come from the tracked lists when possible) — leave empty if not applicable
- next_action: the single next step (one sentence, imperative voice)
- evidence: 2-5 short bullet strings of the actual metrics that support this rec
- suggested_actions: 2-5 concrete tactical actions

============================================================
DEDUPLICATION RULES (CRITICAL)
============================================================

- Do NOT generate a recommendation if an existing OPEN recommendation already covers the same target_page_path AND category. Existing open recs are listed below — skip those topics.
- Merge similar ideas: if two issues share the same page and root cause, output ONE merged recommendation.
- Cap output at 7 recommendations. Quality over quantity. If you only have 3 strong ones, return 3.
- Sort the output array by priority (urgent first).

============================================================
DATA
============================================================

Tracked products: ${JSON.stringify(trackedProducts)}
Tracked services: ${JSON.stringify(trackedServices)}
Important pages (admin priority): ${JSON.stringify([...important])}

Language performance summary:
${JSON.stringify(languageStats, null, 2)}

Top pages (last ${days} days):
${JSON.stringify(pages, null, 2)}

Active funnels:
${JSON.stringify(funnelSummary, null, 2)}

Active conversion goals:
${JSON.stringify(goalSummary, null, 2)}

EXISTING OPEN recommendations (do NOT duplicate these topics):
${JSON.stringify(openSummary, null, 2)}

Return JSON only, matching the schema.`;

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
              user_behavior: { type: 'string' },
              conversion_problem: { type: 'string' },
              suggested_fix: { type: 'string' },
              why_it_helps: { type: 'string' },
              supports_offer: { type: 'string' },
              next_action: { type: 'string' },
              evidence: { type: 'array', items: { type: 'string' } },
              suggested_actions: { type: 'array', items: { type: 'string' } },
            },
            required: [
              'title', 'summary', 'category', 'priority',
              'user_behavior', 'conversion_problem', 'suggested_fix',
              'why_it_helps', 'next_action', 'evidence',
            ],
          },
        },
      },
      required: ['recommendations'],
    };

    const llm = await base44.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: schema,
      model: 'claude_sonnet_4_6',
    });

    const raw = Array.isArray(llm?.recommendations) ? llm.recommendations : [];

    // ----- SERVER-SIDE DEDUPE + MERGE -----
    // Skip if duplicate of an existing open rec (same page + category)
    const openKeys = new Set(
      openRecs.map((r) => `${(r.target_page_path || '').toLowerCase()}::${r.category || 'general'}`),
    );

    // Merge near-duplicates within the new batch by (page + category)
    const mergeMap = new Map();
    for (const r of raw) {
      const key = `${(r.target_page_path || '').toLowerCase()}::${r.category || 'general'}`;
      if (openKeys.has(key)) continue; // already exists open
      const existing = mergeMap.get(key);
      if (!existing) {
        mergeMap.set(key, { ...r, _count: 1 });
      } else {
        // Keep higher priority; combine evidence + actions
        const priorityRank = { urgent: 4, high: 3, medium: 2, low: 1 };
        const keep = priorityRank[r.priority] > priorityRank[existing.priority] ? r : existing;
        const other = keep === r ? existing : r;
        const merged = {
          ...keep,
          evidence: dedupeArr([...(keep.evidence || []), ...(other.evidence || [])]).slice(0, 8),
          suggested_actions: dedupeArr([...(keep.suggested_actions || []), ...(other.suggested_actions || [])]).slice(0, 8),
          _count: (existing._count || 1) + 1,
        };
        mergeMap.set(key, merged);
      }
    }

    // Priority-sorted, capped at 7
    const priorityRank = { urgent: 4, high: 3, medium: 2, low: 1 };
    const merged = [...mergeMap.values()]
      .sort((a, b) => (priorityRank[b.priority] || 0) - (priorityRank[a.priority] || 0))
      .slice(0, 7);

    const batchId = `cir_${Date.now()}`;
    const records = merged.map((r) => ({
      title: String(r.title || '').slice(0, 200),
      summary: String(r.summary || ''),
      category: r.category || 'general',
      priority: r.priority || 'medium',
      impact_estimate: r.impact_estimate || 'medium',
      effort_estimate: r.effort_estimate || 'medium',
      target_page_path: r.target_page_path || '',
      user_behavior: r.user_behavior || '',
      conversion_problem: r.conversion_problem || '',
      suggested_fix: r.suggested_fix || '',
      why_it_helps: r.why_it_helps || '',
      supports_offer: r.supports_offer || '',
      next_action: r.next_action || '',
      evidence: Array.isArray(r.evidence) ? r.evidence.slice(0, 8) : [],
      suggested_actions: Array.isArray(r.suggested_actions) ? r.suggested_actions.slice(0, 8) : [],
      merged_from_count: r._count || 1,
      status: 'new',
      analysis_window_days: days,
      generation_batch_id: batchId,
      model_used: 'claude_sonnet_4_6',
    }));

    let created = 0;
    if (records.length > 0) {
      await base44.asServiceRole.entities.CIRecommendation.bulkCreate(records);
      created = records.length;
    }

    // Urgent email alert
    const urgent = records.filter((r) => r.priority === 'urgent');
    if (urgent.length > 0 && settings.notify_email && settings.notify_on_urgent !== false) {
      const list = urgent.map((u) => `
        <li style="margin-bottom:10px;">
          <strong style="color:#fff;">${escapeHtml(u.title)}</strong><br>
          <span style="color:#9ca3af;font-size:13px;">${escapeHtml(u.summary)}</span><br>
          <span style="color:#f87171;font-size:12px;">Next action: ${escapeHtml(u.next_action || '—')}</span>
        </li>`).join('');
      const html = `
        <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#0a0e17;padding:24px;color:#e5e7eb;">
          <div style="max-width:640px;margin:0 auto;background:#111827;border:1px solid #1f2937;border-radius:12px;padding:24px;">
            <h2 style="color:#fff;margin:0 0 8px;">${urgent.length} urgent conversion recommendation${urgent.length === 1 ? '' : 's'}</h2>
            <p style="color:#9ca3af;margin:0 0 16px;">From the last ${days}-day analysis (${escapeHtml(triggeredBy)}).</p>
            <ul style="color:#e5e7eb;line-height:1.6;padding-left:18px;">${list}</ul>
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
      raw_from_llm: raw.length,
      duplicates_skipped: raw.length - merged.length,
      batch_id: batchId,
      analyzed_pages: pages.length,
      window_days: days,
      triggered_by: triggeredBy,
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});

function dedupeArr(arr) {
  const seen = new Set();
  const out = [];
  for (const v of arr) {
    const k = String(v).trim().toLowerCase();
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out.push(v);
  }
  return out;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}