import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

function genCode(name) {
  const base = (name || 'aff').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 8) || 'aff';
  const suffix = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `${base}-${suffix}`;
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));

    const {
      full_name,
      email,
      country,
      state_or_province = '',
      phone = '',
      website = '',
      social_profiles = '',
      audience_description = '',
      promotion_methods = '',
      payout_method = 'paypal',
      payout_email = '',
      terms_accepted = false,
    } = body || {};

    if (!full_name || !email || !country || !promotion_methods) {
      return Response.json({ ok: false, error: 'Missing required fields.' }, { status: 400 });
    }
    if (!['United States', 'Canada'].includes(country)) {
      return Response.json({ ok: false, error: 'Affiliate program is currently open to United States and Canada only.' }, { status: 400 });
    }
    if (!terms_accepted) {
      return Response.json({ ok: false, error: 'You must accept the affiliate terms.' }, { status: 400 });
    }
    if (!['paypal', 'cashapp', 'crypto'].includes(payout_method)) {
      return Response.json({ ok: false, error: 'Invalid payout method.' }, { status: 400 });
    }

    // Optional logged-in user context.
    let user = null;
    try { user = await base44.auth.me(); } catch { /* not logged in */ }

    // Prevent duplicate applications by email.
    const existing = await base44.asServiceRole.entities.Affiliate.filter({ email });
    if (existing && existing.length > 0) {
      return Response.json({
        ok: false,
        error: 'An affiliate application already exists for this email.',
        status: existing[0].status,
      }, { status: 409 });
    }

    // Generate unique affiliate code.
    let code;
    for (let i = 0; i < 5; i++) {
      const candidate = genCode(full_name);
      const dupe = await base44.asServiceRole.entities.Affiliate.filter({ affiliate_code: candidate });
      if (!dupe || dupe.length === 0) { code = candidate; break; }
    }
    if (!code) code = `aff-${Date.now().toString(36).toUpperCase()}`;

    const created = await base44.asServiceRole.entities.Affiliate.create({
      user_id: user?.id || '',
      full_name,
      email,
      country,
      state_or_province,
      phone,
      website,
      social_profiles,
      audience_description,
      promotion_methods,
      payout_method,
      payout_email,
      status: 'pending',
      affiliate_code: code,
      commission_type: 'percentage',
      commission_rate: 10,
      cookie_duration_days: 90,
      total_clicks: 0,
      total_conversions: 0,
      total_earnings: 0,
      unpaid_earnings: 0,
      paid_earnings: 0,
      terms_accepted: true,
    });

    return Response.json({ ok: true, affiliate_id: created.id, affiliate_code: code }, { status: 200 });
  } catch (error) {
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
});