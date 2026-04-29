import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

async function hashIp(ip) {
  if (!ip) return '';
  const data = new TextEncoder().encode(ip);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));

    const {
      affiliate_code,
      visitor_id,
      landing_url = '',
      referrer_url = '',
      user_agent = '',
      utm_source = '',
      utm_medium = '',
      utm_campaign = '',
      utm_content = '',
      utm_term = '',
      is_new_attribution = false,
    } = body || {};

    if (!affiliate_code || !visitor_id) {
      return Response.json({ ok: false, reason: 'missing_params' }, { status: 200 });
    }

    // Look up affiliate by code (service role — public referral validation).
    const matches = await base44.asServiceRole.entities.Affiliate.filter({ affiliate_code });
    const affiliate = matches?.[0];

    if (!affiliate || affiliate.status !== 'approved') {
      // Don't error — silently no-op so page navigation isn't disrupted.
      return Response.json({ ok: false, reason: 'invalid_or_unapproved' }, { status: 200 });
    }

    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '';
    const ip_hash = await hashIp(ip);

    // Create click record.
    await base44.asServiceRole.entities.AffiliateClick.create({
      affiliate_id: affiliate.id,
      affiliate_code,
      visitor_id,
      ip_hash,
      user_agent,
      landing_url,
      referrer_url,
      utm_source,
      utm_medium,
      utm_campaign,
      utm_content,
      utm_term,
      converted: false,
    });

    // Find existing referral for this visitor + affiliate.
    const existingReferrals = await base44.asServiceRole.entities.AffiliateReferral.filter({
      affiliate_code,
      visitor_id,
    });
    const existing = existingReferrals?.[0];

    const now = new Date();
    const expires = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);

    if (existing) {
      // Update last_click_date + extend expiration unless already converted/disqualified.
      if (existing.status === 'active') {
        await base44.asServiceRole.entities.AffiliateReferral.update(existing.id, {
          last_click_date: now.toISOString(),
          attribution_expires_date: expires.toISOString(),
        });
      }
    } else {
      await base44.asServiceRole.entities.AffiliateReferral.create({
        affiliate_id: affiliate.id,
        affiliate_code,
        visitor_id,
        first_click_date: now.toISOString(),
        last_click_date: now.toISOString(),
        attribution_expires_date: expires.toISOString(),
        status: 'active',
        source_url: referrer_url,
        landing_url,
      });
    }

    // Update affiliate total_clicks counter.
    await base44.asServiceRole.entities.Affiliate.update(affiliate.id, {
      total_clicks: (affiliate.total_clicks || 0) + 1,
    });

    return Response.json({ ok: true, is_new_attribution }, { status: 200 });
  } catch (error) {
    return Response.json({ ok: false, error: error.message }, { status: 200 });
  }
});