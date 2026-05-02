import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only: aggregates counts for the Conversion Intelligence Overview dashboard.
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

    // Pull recent events/sessions (cap), then filter to window in code (SDK $gte filter is unreliable here)
    const [eventsAll, sessionsAll] = await Promise.all([
      base44.asServiceRole.entities.UserEvent.list('-created_date', 5000).catch(() => []),
      base44.asServiceRole.entities.UserSession.list('-created_date', 5000).catch(() => []),
    ]);
    const events = eventsAll.filter(within);
    const sessions = sessionsAll.filter(within);

    // Count conversions from existing entities (real conversions, not synthetic)
    const safeList = async (entity, q) => {
      try { return await base44.asServiceRole.entities[entity].filter(q, '-created_date', 1000); }
      catch {
        try { return await base44.asServiceRole.entities[entity].list('-created_date', 1000); }
        catch { return []; }
      }
    };
    const [paidOrders, leads, inquiries, newsletter, onboarding, sessionBookings, contestSubs, affiliates] = await Promise.all([
      safeList('ServiceOrder', { payment_status: 'paid' }),
      safeList('CRMLead', {}),
      safeList('ServiceInquiry', {}),
      safeList('NewsletterSubscriber', {}),
      safeList('OnboardingBooking', {}),
      safeList('SessionBooking', {}),
      safeList('AppIdeaContestSubmission', {}),
      safeList('Affiliate', {}),
    ]);

    const filterWindow = (arr) => (Array.isArray(arr) ? arr.filter(within) : []);
    const paidOrdersW = filterWindow(paidOrders);
    const leadsW = filterWindow(leads);
    const inquiriesW = filterWindow(inquiries);
    const newsletterW = filterWindow(newsletter);
    const onboardingW = filterWindow(onboarding);
    const sessionBookingsW = filterWindow(sessionBookings);
    const contestSubsW = filterWindow(contestSubs);
    const affiliatesW = filterWindow(affiliates);

    const conversions = {
      paid_orders: paidOrdersW.length,
      crm_leads: leadsW.length,
      service_inquiries: inquiriesW.length,
      newsletter_signups: newsletterW.length,
      onboarding_bookings: onboardingW.length,
      session_bookings: sessionBookingsW.length,
      contest_submissions: contestSubsW.length,
      affiliate_signups: affiliatesW.length,
    };
    const totalConversions = Object.values(conversions).reduce((a, b) => a + b, 0);

    // Aggregations
    const pageViews = events.filter((e) => e.event_type === 'page_view');
    const ctaClicks = events.filter((e) => e.event_type === 'cta_click');
    const formStarts = events.filter((e) => e.event_type === 'form_start');
    const formSubmits = events.filter((e) => e.event_type === 'form_submit');

    const uniqueVisitors = new Set(events.map((e) => e.anonymous_id).filter(Boolean)).size;

    const byPath = new Map();
    for (const e of pageViews) {
      const k = e.page_path || '/';
      if (!byPath.has(k)) byPath.set(k, { path: k, title: e.page_title, views: 0, visitors: new Set(), cta: 0, form_submits: 0 });
      const b = byPath.get(k);
      b.views += 1;
      if (e.anonymous_id) b.visitors.add(e.anonymous_id);
    }
    for (const e of ctaClicks) {
      const b = byPath.get(e.page_path); if (b) b.cta += 1;
    }
    for (const e of formSubmits) {
      const b = byPath.get(e.page_path); if (b) b.form_submits += 1;
    }
    const topPages = [...byPath.values()]
      .map((p) => ({ path: p.path, title: p.title, views: p.views, unique_visitors: p.visitors.size, cta_clicks: p.cta, form_submits: p.form_submits }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 10);

    const trafficSources = {};
    for (const s of sessions) {
      const k = s.traffic_source || 'unknown';
      trafficSources[k] = (trafficSources[k] || 0) + 1;
    }

    const ctaCountByLabel = {};
    for (const e of ctaClicks) {
      const k = (e.event_name || 'cta').slice(0, 60);
      ctaCountByLabel[k] = (ctaCountByLabel[k] || 0) + 1;
    }
    const topCtas = Object.entries(ctaCountByLabel)
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    const overall = {
      visitors: uniqueVisitors,
      sessions: sessions.length,
      page_views: pageViews.length,
      total_conversions: totalConversions,
      conversion_rate: sessions.length ? +((totalConversions / sessions.length) * 100).toFixed(2) : 0,
      cta_clicks: ctaClicks.length,
      form_starts: formStarts.length,
      form_submits: formSubmits.length,
    };

    return Response.json({
      days,
      overall,
      conversions,
      top_pages: topPages,
      traffic_sources: trafficSources,
      top_ctas: topCtas,
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});