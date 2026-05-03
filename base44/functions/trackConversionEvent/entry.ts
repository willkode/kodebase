import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const ALLOWED_EVENT_TYPES = new Set([
  'page_view', 'button_click', 'cta_click', 'form_start', 'form_submit',
  'checkout_start', 'purchase', 'lead_created', 'service_view', 'product_view',
  'pricing_view', 'blog_view', 'scroll_depth', 'time_on_page', 'exit_intent',
  'search', 'download', 'video_play', 'external_link_click',
]);

const truncate = (v, n = 500) => (typeof v === 'string' ? v.slice(0, n) : v);

function deriveTrafficSource(referrer, utm_source, utm_medium) {
  if (utm_medium === 'email' || utm_source === 'newsletter') return 'email';
  if (utm_medium && /cpc|paid|ads/i.test(utm_medium)) return 'paid';
  if (!referrer) return 'direct';
  try {
    const host = new URL(referrer).hostname;
    if (/google|bing|duckduckgo|yahoo/i.test(host)) return 'organic';
    if (/twitter|x\.com|facebook|linkedin|tiktok|youtube|instagram|reddit|discord/i.test(host)) return 'social';
    return 'referral';
  } catch { return 'unknown'; }
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return Response.json({ error: 'method_not_allowed' }, { status: 405 });

  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json();

    const event_type = body.event_type;
    if (!ALLOWED_EVENT_TYPES.has(event_type)) {
      return Response.json({ error: 'invalid_event_type' }, { status: 400 });
    }

    // Sanitize / cap
    const evt = {
      user_id: truncate(body.user_id, 80) || undefined,
      session_id: truncate(body.session_id, 80),
      anonymous_id: truncate(body.anonymous_id, 80),
      event_type,
      event_name: truncate(body.event_name, 200) || event_type,
      page_url: truncate(body.page_url, 500),
      page_path: truncate(body.page_path, 300),
      page_title: truncate(body.page_title, 300),
      page_type: body.page_type || 'other',
      language: truncate(body.language, 20) || 'en',
      referrer: truncate(body.referrer, 500),
      device_type: body.device_type || 'unknown',
      browser: truncate(body.browser, 40),
      operating_system: truncate(body.operating_system, 40),
      utm_source: truncate(body.utm_source, 120),
      utm_medium: truncate(body.utm_medium, 120),
      utm_campaign: truncate(body.utm_campaign, 120),
      utm_content: truncate(body.utm_content, 200),
      utm_term: truncate(body.utm_term, 200),
      metadata: typeof body.metadata === 'object' ? body.metadata : {},
    };

    // Defensive: never store anything that looks like sensitive form data
    if (evt.metadata) {
      const md = JSON.stringify(evt.metadata).toLowerCase();
      if (/password|cc[_-]?number|cvv|card[_-]?number|ssn/i.test(md)) {
        evt.metadata = { redacted: true };
      }
    }

    await base44.asServiceRole.entities.UserEvent.create(evt);

    // Maintain a UserSession row (upsert by session_id)
    if (evt.session_id) {
      const existing = await base44.asServiceRole.entities.UserSession
        .filter({ session_id: evt.session_id }, '-created_date', 1)
        .catch(() => []);
      const now = new Date().toISOString();

      if (!existing || existing.length === 0) {
        await base44.asServiceRole.entities.UserSession.create({
          session_id: evt.session_id,
          anonymous_id: evt.anonymous_id,
          user_id: evt.user_id,
          first_page: evt.page_path,
          last_page: evt.page_path,
          referrer: evt.referrer,
          traffic_source: deriveTrafficSource(evt.referrer, evt.utm_source, evt.utm_medium),
          utm_source: evt.utm_source,
          utm_medium: evt.utm_medium,
          utm_campaign: evt.utm_campaign,
          utm_content: evt.utm_content,
          utm_term: evt.utm_term,
          device_type: evt.device_type,
          browser: evt.browser,
          operating_system: evt.operating_system,
          started_at: now,
          ended_at: now,
          page_count: evt.event_type === 'page_view' ? 1 : 0,
          event_count: 1,
          converted: false,
        });
      } else {
        const s = existing[0];
        const startedAt = new Date(s.started_at || s.created_date || now);
        const duration = Math.max(0, Math.round((Date.now() - startedAt.getTime()) / 1000));
        await base44.asServiceRole.entities.UserSession.update(s.id, {
          last_page: evt.page_path,
          ended_at: now,
          duration_seconds: duration,
          page_count: (s.page_count || 0) + (evt.event_type === 'page_view' ? 1 : 0),
          event_count: (s.event_count || 0) + 1,
          user_id: s.user_id || evt.user_id,
        });
      }
    }

    return Response.json({ ok: true });
  } catch (error) {
    // Never break the client
    return Response.json({ ok: false, error: error.message }, { status: 200 });
  }
});