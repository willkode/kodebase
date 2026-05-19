import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Daily health check: compares CRM leads created in the last 24h
// against a baseline and alerts if zero leads come in (likely indicates a broken pipeline).
// Also reports CRM intake activity so divergences from email volume can be spotted.
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch(() => null);

    // Admin-only OR scheduled (no user when called by automation)
    if (user && user.role !== 'admin') {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const now = new Date();
    const since24h = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();
    const since7d = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();

    // Fetch recent leads (limit 200 to keep it fast)
    const recentLeads = await base44.asServiceRole.entities.CRMLead.list('-created_date', 200);

    const leads24h = recentLeads.filter(l => l.created_date >= since24h);
    const leads7d = recentLeads.filter(l => l.created_date >= since7d);

    // Average daily lead count over the last 7 days
    const avgDaily = leads7d.length / 7;

    // Alert conditions:
    // - Zero leads in 24h AND avg > 0.5/day (something was working, now isn't)
    // - 24h volume drops below 25% of weekly average
    const isZeroAlert = leads24h.length === 0 && avgDaily >= 0.5;
    const isLowAlert = !isZeroAlert && avgDaily >= 1 && leads24h.length < (avgDaily * 0.25);

    const shouldAlert = isZeroAlert || isLowAlert;

    if (shouldAlert) {
      const reason = isZeroAlert
        ? `No CRM leads in last 24h (7-day avg: ${avgDaily.toFixed(1)}/day). Form pipeline may be broken.`
        : `Only ${leads24h.length} CRM lead(s) in last 24h vs 7-day avg of ${avgDaily.toFixed(1)}/day. Possible drop-off.`;

      try {
        await base44.asServiceRole.integrations.Core.SendEmail({
          to: 'iamwillkode@gmail.com',
          subject: '⚠️ Form Submission Health Alert — KodeBase',
          body: `${reason}\n\nLast 24h: ${leads24h.length} leads\nLast 7 days: ${leads7d.length} leads\n7-day avg: ${avgDaily.toFixed(2)}/day\n\nCheck Gmail for incoming form emails and compare against CRM at /crm/leads.\n\nIf email count > CRM count, the crmIntake function may be failing.`,
        });
      } catch (emailErr) {
        console.error('Failed to send health alert email:', emailErr.message);
      }
    }

    return Response.json({
      ok: true,
      leads_last_24h: leads24h.length,
      leads_last_7d: leads7d.length,
      avg_daily_7d: Number(avgDaily.toFixed(2)),
      alerted: shouldAlert,
      checked_at: now.toISOString(),
    });
  } catch (error) {
    console.error('Health check error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});