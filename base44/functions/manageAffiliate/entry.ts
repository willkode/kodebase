import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only: approve, reject, suspend, reactivate, or update affiliate commission settings.
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await req.json().catch(() => ({}));
    const { affiliate_id, action, reason, admin_notes, commission_type, commission_rate } = body || {};

    if (!affiliate_id || !action) {
      return Response.json({ error: 'Missing affiliate_id or action' }, { status: 400 });
    }

    const updates = {};
    const now = new Date().toISOString();

    switch (action) {
      case 'approve':
        updates.status = 'approved';
        updates.approved_date = now;
        if (admin_notes) updates.admin_notes = admin_notes;
        break;
      case 'reject':
        updates.status = 'rejected';
        updates.rejection_reason = reason || '';
        break;
      case 'suspend':
        updates.status = 'suspended';
        updates.suspended_date = now;
        if (admin_notes) updates.admin_notes = admin_notes;
        break;
      case 'reactivate':
        updates.status = 'approved';
        break;
      case 'update_commission':
        if (commission_type) updates.commission_type = commission_type;
        if (commission_rate !== undefined && commission_rate !== null) updates.commission_rate = Number(commission_rate);
        break;
      case 'update_notes':
        updates.admin_notes = admin_notes || '';
        break;
      default:
        return Response.json({ error: 'Invalid action' }, { status: 400 });
    }

    const updated = await base44.asServiceRole.entities.Affiliate.update(affiliate_id, updates);

    // Send approval email when affiliate is approved (or reactivated to approved).
    if ((action === 'approve' || action === 'reactivate') && updated?.email) {
      try {
        const code = updated.affiliate_code || '';
        const fullName = updated.full_name || 'there';
        const rate = updated.commission_rate || 10;
        const refUrl = `https://kodebase.us/?ref=${code}`;
        const dashboardUrl = 'https://kodebase.us/affiliate/dashboard';

        const html = `
<!DOCTYPE html>
<html><body style="margin:0;padding:0;background:#0a0e17;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0a0e17;padding:40px 20px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#161b22;border:1px solid #1f2937;border-radius:16px;overflow:hidden;">
        <tr><td style="background:linear-gradient(135deg,#dc2626 0%,#ea580c 100%);padding:40px 32px;text-align:center;">
          <h1 style="margin:0;color:#ffffff;font-size:28px;font-weight:800;letter-spacing:-0.5px;">You're Approved! 🎉</h1>
          <p style="margin:8px 0 0;color:#fff5f5;font-size:15px;">Welcome to the KodeBase Affiliate Program</p>
        </td></tr>
        <tr><td style="padding:32px;">
          <p style="margin:0 0 16px;color:#e5e7eb;font-size:16px;line-height:1.6;">Hey ${fullName},</p>
          <p style="margin:0 0 24px;color:#d1d5db;font-size:15px;line-height:1.7;">
            Great news — your application to the KodeBase Affiliate Program has been <strong style="color:#ffffff;">approved</strong>. You can start sharing your link and earning commissions today.
          </p>

          <div style="background:#0a0e17;border:1px solid #1f2937;border-radius:12px;padding:20px;margin:0 0 24px;">
            <div style="font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:#6b7280;margin-bottom:8px;">Your Affiliate Code</div>
            <div style="font-family:ui-monospace,SFMono-Regular,monospace;font-size:22px;font-weight:700;color:#f87171;letter-spacing:1px;">${code}</div>
          </div>

          <div style="background:#0a0e17;border:1px solid #1f2937;border-radius:12px;padding:20px;margin:0 0 24px;">
            <div style="font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:#6b7280;margin-bottom:8px;">Your Referral Link</div>
            <div style="font-family:ui-monospace,SFMono-Regular,monospace;font-size:14px;color:#e5e7eb;word-break:break-all;">${refUrl}</div>
          </div>

          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px;">
            <tr>
              <td width="33%" style="padding:12px;background:#0a0e17;border:1px solid #1f2937;border-radius:10px;text-align:center;">
                <div style="font-size:20px;font-weight:700;color:#ffffff;">${rate}%</div>
                <div style="font-size:11px;color:#9ca3af;margin-top:4px;">Commission</div>
              </td>
              <td width="6"></td>
              <td width="33%" style="padding:12px;background:#0a0e17;border:1px solid #1f2937;border-radius:10px;text-align:center;">
                <div style="font-size:20px;font-weight:700;color:#ffffff;">90</div>
                <div style="font-size:11px;color:#9ca3af;margin-top:4px;">Day Cookie</div>
              </td>
              <td width="6"></td>
              <td width="33%" style="padding:12px;background:#0a0e17;border:1px solid #1f2937;border-radius:10px;text-align:center;">
                <div style="font-size:20px;font-weight:700;color:#ffffff;">$100</div>
                <div style="font-size:11px;color:#9ca3af;margin-top:4px;">Min Payout</div>
              </td>
            </tr>
          </table>

          <div style="text-align:center;margin:0 0 24px;">
            <a href="${dashboardUrl}" style="display:inline-block;background:#dc2626;color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:8px;font-weight:600;font-size:15px;">Open Affiliate Dashboard</a>
          </div>

          <h3 style="margin:24px 0 12px;color:#ffffff;font-size:16px;font-weight:700;">Quick Tips</h3>
          <ul style="margin:0 0 24px;padding-left:20px;color:#d1d5db;font-size:14px;line-height:1.8;">
            <li>Share your link on social, in newsletters, or with clients</li>
            <li>Anyone who clicks gets tracked for 90 days</li>
            <li>Payouts go out at the end of each month once you hit $100</li>
            <li>You can track clicks, conversions, and earnings in your dashboard anytime</li>
          </ul>

          <p style="margin:24px 0 0;color:#9ca3af;font-size:13px;line-height:1.6;">
            Questions? Just reply to this email — happy to help.
          </p>
          <p style="margin:16px 0 0;color:#d1d5db;font-size:14px;">— Will Kode &amp; the KodeBase team</p>
        </td></tr>
        <tr><td style="padding:20px 32px;background:#0a0e17;border-top:1px solid #1f2937;text-align:center;">
          <p style="margin:0;color:#6b7280;font-size:12px;">© ${new Date().getFullYear()} KodeBase. All rights reserved.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`.trim();

        await base44.asServiceRole.integrations.Core.SendEmail({
          from_name: 'KodeBase',
          to: updated.email,
          subject: '🎉 You\'re approved as a KodeBase Affiliate!',
          body: html,
        });
      } catch (emailErr) {
        console.error('Approval email failed (non-blocking):', emailErr.message);
      }
    }

    return Response.json({ ok: true, affiliate: updated });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});