import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only: detailed metrics for a single page path.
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
    const path = body.path || url.searchParams.get('path');
    const days = Math.max(1, Math.min(90, parseInt(body.days || url.searchParams.get('days') || '30', 10)));
    if (!path) return Response.json({ error: 'missing_path' }, { status: 400 });

    const sinceMs = Date.now() - days * 24 * 60 * 60 * 1000;

    const eventsAll = await base44.asServiceRole.entities.UserEvent
      .filter({ page_path: path }, '-created_date', 5000)
      .catch(() => []);
    const events = eventsAll.filter((e) => {
      const d = e?.created_date ? new Date(e.created_date).getTime() : 0;
      return d >= sinceMs;
    });

    const summary = {
      page_path: path,
      page_title: events[0]?.page_title || path,
      page_type: events[0]?.page_type || 'other',
      total_events: events.length,
      page_views: 0,
      unique_visitors: new Set(),
      cta_clicks: 0,
      form_starts: 0,
      form_submits: 0,
      scroll_25: 0, scroll_50: 0, scroll_75: 0, scroll_100: 0,
      time_samples: [],
    };

    const eventCounts = {};
    const ctaLabels = {};
    const referrers = {};
    const devices = {};
    const utmSources = {};

    for (const e of events) {
      eventCounts[e.event_type] = (eventCounts[e.event_type] || 0) + 1;
      if (e.event_type === 'page_view') {
        summary.page_views += 1;
        if (e.anonymous_id) summary.unique_visitors.add(e.anonymous_id);
      } else if (e.event_type === 'cta_click') {
        summary.cta_clicks += 1;
        const k = (e.event_name || 'cta').slice(0, 60);
        ctaLabels[k] = (ctaLabels[k] || 0) + 1;
      } else if (e.event_type === 'form_start') summary.form_starts += 1;
      else if (e.event_type === 'form_submit') summary.form_submits += 1;
      else if (e.event_type === 'scroll_depth') {
        const pct = e.metadata?.percent;
        if (pct === 25) summary.scroll_25 += 1;
        else if (pct === 50) summary.scroll_50 += 1;
        else if (pct === 75) summary.scroll_75 += 1;
        else if (pct === 100) summary.scroll_100 += 1;
      } else if (e.event_type === 'time_on_page') {
        const s = e.metadata?.seconds;
        if (typeof s === 'number' && s > 0 && s < 3600) summary.time_samples.push(s);
      }

      if (e.referrer) {
        try {
          const host = new URL(e.referrer).hostname;
          referrers[host] = (referrers[host] || 0) + 1;
        } catch { /* skip */ }
      }
      if (e.device_type) devices[e.device_type] = (devices[e.device_type] || 0) + 1;
      if (e.utm_source) utmSources[e.utm_source] = (utmSources[e.utm_source] || 0) + 1;
    }

    const avgTime = summary.time_samples.length
      ? Math.round(summary.time_samples.reduce((a, b) => a + b, 0) / summary.time_samples.length)
      : 0;

    return Response.json({
      page_path: summary.page_path,
      page_title: summary.page_title,
      page_type: summary.page_type,
      page_views: summary.page_views,
      unique_visitors: summary.unique_visitors.size,
      cta_clicks: summary.cta_clicks,
      form_starts: summary.form_starts,
      form_submits: summary.form_submits,
      scroll: {
        25: summary.scroll_25, 50: summary.scroll_50,
        75: summary.scroll_75, 100: summary.scroll_100,
      },
      average_time_on_page: avgTime,
      event_counts: eventCounts,
      top_ctas: Object.entries(ctaLabels).map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count).slice(0, 10),
      top_referrers: Object.entries(referrers).map(([host, count]) => ({ host, count })).sort((a, b) => b.count - a.count).slice(0, 10),
      devices,
      utm_sources: utmSources,
      days,
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});