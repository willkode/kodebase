import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only: aggregates per-page metrics from UserEvent + UserSession.
// Phase 2 — read-only computation (no writes), so it can run on demand.
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'forbidden' }, { status: 403 });
    }

    const url = new URL(req.url);
    let body = {};
    if (req.method === 'POST') { try { body = await req.json(); } catch { /* noop */ } }
    const days = Math.max(1, Math.min(90, parseInt(body.days || url.searchParams.get('days') || '30', 10)));
    const sinceMs = Date.now() - days * 24 * 60 * 60 * 1000;
    const within = (rec) => {
      const d = rec?.created_date ? new Date(rec.created_date).getTime() : 0;
      return d >= sinceMs;
    };

    const [eventsAll, sessionsAll, settingsArr] = await Promise.all([
      base44.asServiceRole.entities.UserEvent.list('-created_date', 10000).catch(() => []),
      base44.asServiceRole.entities.UserSession.list('-created_date', 10000).catch(() => []),
      base44.asServiceRole.entities.CISettings.list('-created_date', 1).catch(() => []),
    ]);
    const events = eventsAll.filter(within);
    const sessions = sessionsAll.filter(within);

    const settings = settingsArr[0] || {};
    const ignored = new Set((settings.ignored_pages || []).map((p) => p.trim()));

    // Build a session-level index: which session entered which path first/last
    const sessionIndex = new Map();
    for (const s of sessions) sessionIndex.set(s.session_id, s);

    const pages = new Map(); // path -> aggregator
    const ensure = (path, title, type) => {
      if (!pages.has(path)) {
        pages.set(path, {
          path, title, type,
          views: 0,
          visitors: new Set(),
          sessions: new Set(),
          time_samples: [],
          scroll: { 25: 0, 50: 0, 75: 0, 100: 0 },
          cta: 0,
          form_starts: 0,
          form_submits: 0,
          first_session_count: 0,
          last_session_count: 0,
        });
      }
      return pages.get(path);
    };

    for (const e of events) {
      const path = e.page_path || '/';
      if (ignored.has(path)) continue;
      const bucket = ensure(path, e.page_title, e.page_type);

      if (e.event_type === 'page_view') {
        bucket.views += 1;
        if (e.anonymous_id) bucket.visitors.add(e.anonymous_id);
        if (e.session_id) bucket.sessions.add(e.session_id);
      } else if (e.event_type === 'cta_click') {
        bucket.cta += 1;
      } else if (e.event_type === 'form_start') {
        bucket.form_starts += 1;
      } else if (e.event_type === 'form_submit') {
        bucket.form_submits += 1;
      } else if (e.event_type === 'scroll_depth') {
        const pct = e.metadata && e.metadata.percent;
        if (pct === 25 || pct === 50 || pct === 75 || pct === 100) bucket.scroll[pct] += 1;
      } else if (e.event_type === 'time_on_page') {
        const s = e.metadata && e.metadata.seconds;
        if (typeof s === 'number' && s > 0 && s < 3600) bucket.time_samples.push(s);
      }
    }

    // Bounce / exit calculations from sessions
    for (const s of sessions) {
      if (s.first_page) {
        const bucket = ensure(s.first_page, null, null);
        bucket.first_session_count += 1;
        // Single-page session = bounce on first_page
        if ((s.page_count || 0) <= 1) {
          bucket._bounces = (bucket._bounces || 0) + 1;
        }
      }
      if (s.last_page) {
        const bucket = ensure(s.last_page, null, null);
        bucket.last_session_count += 1;
      }
    }

    const rows = [...pages.values()].map((p) => {
      const avgTime = p.time_samples.length
        ? Math.round(p.time_samples.reduce((a, b) => a + b, 0) / p.time_samples.length)
        : 0;
      const bounceRate = p.first_session_count
        ? +(((p._bounces || 0) / p.first_session_count) * 100).toFixed(1)
        : 0;
      const exitRate = p.sessions.size
        ? +((p.last_session_count / p.sessions.size) * 100).toFixed(1)
        : 0;
      const conversionCount = p.form_submits; // Phase 2 proxy; refined when goals match
      const conversionRate = p.views ? +((conversionCount / p.views) * 100).toFixed(2) : 0;
      const ctaRate = p.views ? +((p.cta / p.views) * 100).toFixed(2) : 0;

      return {
        page_path: p.path,
        page_title: p.title || p.path,
        page_type: p.type || 'other',
        total_views: p.views,
        unique_visitors: p.visitors.size,
        sessions_started_here: p.first_session_count,
        average_time_on_page: avgTime,
        bounce_rate: bounceRate,
        exit_rate: exitRate,
        scroll_25_percent: p.scroll[25],
        scroll_50_percent: p.scroll[50],
        scroll_75_percent: p.scroll[75],
        scroll_100_percent: p.scroll[100],
        cta_clicks: p.cta,
        cta_rate: ctaRate,
        form_starts: p.form_starts,
        form_submits: p.form_submits,
        conversion_count: conversionCount,
        conversion_rate: conversionRate,
      };
    });

    rows.sort((a, b) => b.total_views - a.total_views);

    return Response.json({ days, count: rows.length, rows });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});