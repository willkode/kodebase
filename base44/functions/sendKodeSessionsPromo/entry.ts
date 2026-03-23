import { createClientFromRequest } from 'npm:@base44/sdk@0.8.21';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const { to } = await req.json();
    if (!to) {
      return Response.json({ error: 'Recipient email is required' }, { status: 400 });
    }

    const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;background-color:#0a0e17;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background-color:#0a0e17;">
    
    <!-- Header -->
    <div style="text-align:center;padding:40px 30px 20px;">
      <img src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png" alt="KodeBase" style="height:40px;width:auto;" />
    </div>

    <!-- Hero -->
    <div style="padding:20px 30px 30px;text-align:center;">
      <div style="display:inline-block;background-color:rgba(220,38,38,0.15);border:1px solid rgba(220,38,38,0.3);border-radius:20px;padding:6px 16px;margin-bottom:16px;">
        <span style="color:#f87171;font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;">Live 1-on-1 Sessions</span>
      </div>
      <h1 style="color:#ffffff;font-size:28px;font-weight:700;line-height:1.3;margin:16px 0 12px;">Get Unstuck. Build Faster.<br/>Book a Kode Session.</h1>
      <p style="color:#9ca3af;font-size:15px;line-height:1.6;margin:0 0 24px;">Live screen-share sessions with <strong style="color:#ffffff;">Will Kode</strong> — a 30-year developer who builds, debugs, patches, and fixes your app hands-on, in real time.</p>
    </div>

    <!-- What You Get -->
    <div style="padding:0 30px 30px;">
      <div style="background-color:#161b22;border:1px solid #1e293b;border-radius:12px;padding:24px;">
        <h2 style="color:#ffffff;font-size:18px;font-weight:600;margin:0 0 16px;">What Happens in a Session</h2>
        <table style="width:100%;" cellpadding="0" cellspacing="0">
          <tr>
            <td style="padding:6px 0;color:#d1d5db;font-size:14px;">🐛 <strong style="color:#ffffff;">Live Debugging</strong> — Fix bugs together in real time</td>
          </tr>
          <tr>
            <td style="padding:6px 0;color:#d1d5db;font-size:14px;">🏗️ <strong style="color:#ffffff;">Feature Building</strong> — Build features live, side by side</td>
          </tr>
          <tr>
            <td style="padding:6px 0;color:#d1d5db;font-size:14px;">🧠 <strong style="color:#ffffff;">Architecture Help</strong> — Plan scalable app structure</td>
          </tr>
          <tr>
            <td style="padding:6px 0;color:#d1d5db;font-size:14px;">🎯 <strong style="color:#ffffff;">Prompt Tuning</strong> — Improve your AI prompts</td>
          </tr>
          <tr>
            <td style="padding:6px 0;color:#d1d5db;font-size:14px;">🔒 <strong style="color:#ffffff;">Security Review</strong> — Spot vulnerabilities live</td>
          </tr>
          <tr>
            <td style="padding:6px 0;color:#d1d5db;font-size:14px;">🎓 <strong style="color:#ffffff;">Screen-share Teaching</strong> — Learn while we build</td>
          </tr>
        </table>
      </div>
    </div>

    <!-- Pricing Cards -->
    <div style="padding:0 30px 30px;">
      <table style="width:100%;" cellpadding="0" cellspacing="0">
        <tr>
          <!-- 1 Hour -->
          <td style="width:48%;vertical-align:top;padding-right:2%;">
            <div style="background-color:#161b22;border:1px solid #1e293b;border-radius:12px;padding:20px;text-align:center;">
              <h3 style="color:#ffffff;font-size:16px;font-weight:600;margin:0 0 4px;">1 Hour Session</h3>
              <p style="color:#9ca3af;font-size:12px;margin:0 0 12px;">Quick fixes &amp; focused guidance</p>
              <div style="color:#ffffff;font-size:28px;font-weight:700;margin:0 0 4px;">$75</div>
              <p style="color:#6b7280;font-size:11px;margin:0 0 16px;">one-time</p>
              <div style="color:#9ca3af;font-size:12px;text-align:left;line-height:1.8;">
                ✓ 60 min live session<br/>
                ✓ Screen share + live coding<br/>
                ✓ Bug triage or focused build<br/>
                ✓ Follow-up notes
              </div>
            </div>
          </td>
          <!-- 2 Hour -->
          <td style="width:48%;vertical-align:top;padding-left:2%;">
            <div style="background-color:#161b22;border:2px solid #dc2626;border-radius:12px;padding:20px;text-align:center;position:relative;">
              <div style="background-color:#dc2626;color:#ffffff;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:4px 12px;border-radius:10px;display:inline-block;margin-bottom:8px;">Most Popular</div>
              <h3 style="color:#ffffff;font-size:16px;font-weight:600;margin:0 0 4px;">2 Hour Session</h3>
              <p style="color:#9ca3af;font-size:12px;margin:0 0 12px;">Deeper building &amp; debugging</p>
              <div style="color:#ffffff;font-size:28px;font-weight:700;margin:0 0 4px;">$150</div>
              <p style="color:#6b7280;font-size:11px;margin:0 0 16px;">one-time</p>
              <div style="color:#9ca3af;font-size:12px;text-align:left;line-height:1.8;">
                ✓ 120 min live session<br/>
                ✓ Feature builds + debugging<br/>
                ✓ Workflow setup<br/>
                ✓ Priority follow-up
              </div>
            </div>
          </td>
        </tr>
      </table>
    </div>

    <!-- KodeCare Banner -->
    <div style="padding:0 30px 30px;">
      <div style="background:linear-gradient(135deg,#1e1b4b,#312e81);border:1px solid #4338ca;border-radius:12px;padding:24px;text-align:center;">
        <div style="display:inline-block;background-color:rgba(99,102,241,0.2);border-radius:10px;padding:3px 10px;margin-bottom:10px;">
          <span style="color:#a5b4fc;font-size:11px;font-weight:600;">SAVE 33%</span>
        </div>
        <h3 style="color:#ffffff;font-size:18px;font-weight:600;margin:0 0 8px;">KodeCare — Ongoing Monthly Support</h3>
        <p style="color:#c7d2fe;font-size:13px;line-height:1.5;margin:0 0 12px;">Dedicated weekly time slots, priority scheduling, and continuous guidance — all at <strong style="color:#ffffff;">$50/hr</strong> (vs $75). 10hr minimum/month.</p>
        <a href="https://kodebase.us/services/kodecare" style="display:inline-block;background-color:#6366f1;color:#ffffff;text-decoration:none;padding:10px 24px;border-radius:8px;font-size:13px;font-weight:600;">Learn More About KodeCare</a>
      </div>
    </div>

    <!-- CTA -->
    <div style="padding:0 30px 40px;text-align:center;">
      <h2 style="color:#ffffff;font-size:22px;font-weight:700;margin:0 0 8px;">Ready to get unstuck?</h2>
      <p style="color:#9ca3af;font-size:14px;margin:0 0 24px;">Book your session and start building with confidence.</p>
      <a href="https://kodebase.us/services/kode-sessions" style="display:inline-block;background-color:#dc2626;color:#ffffff;text-decoration:none;padding:14px 36px;border-radius:10px;font-size:15px;font-weight:700;">Book a Kode Session →</a>
    </div>

    <!-- Footer -->
    <div style="padding:20px 30px 30px;border-top:1px solid #1e293b;text-align:center;">
      <p style="color:#6b7280;font-size:11px;line-height:1.6;margin:0;">
        You're receiving this email because you're part of the KodeBase community.<br/>
        © ${new Date().getFullYear()} KodeBase. All rights reserved.<br/>
        <a href="https://kodebase.us" style="color:#9ca3af;text-decoration:underline;">kodebase.us</a>
      </p>
    </div>

  </div>
</body>
</html>`;

    await base44.integrations.Core.SendEmail({
      to,
      subject: "🔧 Get Unstuck — Book a Live Kode Session with Will Kode",
      body: htmlBody,
      from_name: "KodeBase",
    });

    return Response.json({ success: true, message: `Promo email sent to ${to}` });
  } catch (error) {
    console.error('sendKodeSessionsPromo error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});