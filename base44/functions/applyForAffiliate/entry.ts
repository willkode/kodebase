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

    // Notify admin that a new affiliate application needs review (non-blocking).
    try {
      const reviewUrl = `https://kodebase.us/admin/affiliates/${created.id}`;
      const html = `
<!DOCTYPE html>
<html><body style="margin:0;padding:0;background:#0a0e17;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0a0e17;padding:40px 20px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#161b22;border:1px solid #1f2937;border-radius:16px;overflow:hidden;">
        <tr><td style="background:linear-gradient(135deg,#dc2626 0%,#ea580c 100%);padding:28px 32px;">
          <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:800;letter-spacing:-0.3px;">New Affiliate Application</h1>
          <p style="margin:6px 0 0;color:#fff5f5;font-size:13px;">A new application is pending your review.</p>
        </td></tr>
        <tr><td style="padding:28px 32px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;color:#e5e7eb;">
            <tr><td style="padding:6px 0;color:#9ca3af;width:140px;">Name</td><td style="padding:6px 0;color:#ffffff;font-weight:600;">${full_name}</td></tr>
            <tr><td style="padding:6px 0;color:#9ca3af;">Email</td><td style="padding:6px 0;color:#ffffff;">${email}</td></tr>
            <tr><td style="padding:6px 0;color:#9ca3af;">Country</td><td style="padding:6px 0;color:#ffffff;">${country}${state_or_province ? `, ${state_or_province}` : ''}</td></tr>
            ${website ? `<tr><td style="padding:6px 0;color:#9ca3af;">Website</td><td style="padding:6px 0;color:#ffffff;">${website}</td></tr>` : ''}
            ${social_profiles ? `<tr><td style="padding:6px 0;color:#9ca3af;">Socials</td><td style="padding:6px 0;color:#ffffff;">${social_profiles}</td></tr>` : ''}
            <tr><td style="padding:6px 0;color:#9ca3af;">Payout</td><td style="padding:6px 0;color:#ffffff;">${payout_method}${payout_email ? ` — ${payout_email}` : ''}</td></tr>
            <tr><td style="padding:6px 0;color:#9ca3af;">Code</td><td style="padding:6px 0;color:#f87171;font-family:ui-monospace,monospace;">${code}</td></tr>
          </table>

          <div style="margin-top:20px;padding:16px;background:#0a0e17;border:1px solid #1f2937;border-radius:10px;">
            <div style="font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#6b7280;margin-bottom:6px;">Promotion Plan</div>
            <div style="color:#d1d5db;font-size:14px;line-height:1.6;white-space:pre-wrap;">${(promotion_methods || '').replace(/</g, '&lt;')}</div>
          </div>

          ${audience_description ? `<div style="margin-top:12px;padding:16px;background:#0a0e17;border:1px solid #1f2937;border-radius:10px;">
            <div style="font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#6b7280;margin-bottom:6px;">Audience</div>
            <div style="color:#d1d5db;font-size:14px;line-height:1.6;white-space:pre-wrap;">${audience_description.replace(/</g, '&lt;')}</div>
          </div>` : ''}

          <div style="text-align:center;margin-top:24px;">
            <a href="${reviewUrl}" style="display:inline-block;background:#dc2626;color:#ffffff;text-decoration:none;padding:12px 28px;border-radius:8px;font-weight:600;font-size:14px;">Review Application</a>
          </div>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`.trim();

      await base44.asServiceRole.functions.invoke('sendEmail', {
        to: 'iamwillkode@gmail.com',
        subject: `New Affiliate Application — ${full_name}`,
        html,
        from: 'KodeBase <noreply@kodebase.us>',
      });
    } catch (notifyErr) {
      console.error('Admin notification email failed (non-blocking):', notifyErr.message);
    }

    return Response.json({ ok: true, affiliate_id: created.id, affiliate_code: code }, { status: 200 });
  } catch (error) {
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
});