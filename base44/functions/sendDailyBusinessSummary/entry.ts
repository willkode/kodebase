import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';
import { Resend } from 'npm:resend@3.2.0';

const resend = new Resend(Deno.env.get('RESEND_API_KEY'));
const RECIPIENT = 'iamwillkode@gmail.com';
const FROM = 'KodeBase <noreply@kodebase.us>';

function isWithinLast24Hours(record, since) {
  const dateValue = record.created_date || record.subscribed_at || record.last_activity_at || record.updated_date;
  if (!dateValue) return false;
  return new Date(dateValue) >= since;
}

function currency(value) {
  const amount = Number(value || 0);
  return `$${amount.toFixed(2)}`;
}

function buildRow(label, value) {
  return `
    <tr>
      <td style="padding:14px 16px;border-bottom:1px solid #1f2937;color:#d1d5db;font-size:15px;">${label}</td>
      <td style="padding:14px 16px;border-bottom:1px solid #1f2937;color:#ffffff;font-size:20px;font-weight:700;text-align:right;">${value}</td>
    </tr>`;
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const now = new Date();
    const since = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const [serviceOrders, crmOrders, abandonedCarts, subscribers] = await Promise.all([
      base44.asServiceRole.entities.ServiceOrder.list('-created_date', 1000),
      base44.asServiceRole.entities.CRMOrder.list('-created_date', 1000),
      base44.asServiceRole.entities.AbandonedCart.list('-created_date', 1000),
      base44.asServiceRole.entities.NewsletterSubscriber.list('-created_date', 1000),
    ]);

    const recentServiceOrders = serviceOrders.filter((order) => isWithinLast24Hours(order, since));
    const recentCrmOrders = crmOrders.filter((order) => isWithinLast24Hours(order, since));
    const recentPaidServiceOrders = recentServiceOrders.filter((order) => order.payment_status === 'paid');
    const recentAbandonedCarts = abandonedCarts.filter((cart) => isWithinLast24Hours(cart, since));
    const recentNewsletterSignups = subscribers.filter((subscriber) => isWithinLast24Hours(subscriber, since));

    const serviceRevenue = recentPaidServiceOrders.reduce((sum, order) => sum + Number(order.price || 0), 0);
    const crmRevenue = recentCrmOrders.reduce((sum, order) => sum + Number(order.value || 0), 0);
    const totalOrders = recentPaidServiceOrders.length + recentCrmOrders.length;
    const totalRevenue = serviceRevenue + crmRevenue;

    const reportDate = now.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'America/Chicago',
    });

    const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"/><title>Daily KodeBase Summary</title></head>
<body style="margin:0;padding:0;background:#0a0e17;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0e17;padding:40px 20px;">
    <tr><td align="center">
      <table width="620" cellpadding="0" cellspacing="0" style="max-width:620px;background:#111827;border:1px solid #1f2937;border-radius:14px;overflow:hidden;">
        <tr><td style="background:linear-gradient(90deg,#dc2626,#f97316);height:4px;"></td></tr>
        <tr><td style="padding:34px 30px 20px;">
          <img src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png" alt="KodeBase" style="height:34px;width:auto;display:block;margin-bottom:22px;"/>
          <h1 style="color:#ffffff;font-size:28px;line-height:1.2;margin:0 0 8px;font-weight:800;">Daily KodeBase Summary</h1>
          <p style="color:#9ca3af;font-size:15px;line-height:1.6;margin:0 0 24px;">Here is what happened in the last 24 hours as of ${reportDate} at 6:00 AM Central.</p>

          <table width="100%" cellpadding="0" cellspacing="0" style="background:#0d1117;border:1px solid #1f2937;border-radius:10px;overflow:hidden;margin:0 0 24px;">
            ${buildRow('Total orders', totalOrders)}
            ${buildRow('Paid product/service orders', recentPaidServiceOrders.length)}
            ${buildRow('CRM orders', recentCrmOrders.length)}
            ${buildRow('Estimated revenue', currency(totalRevenue))}
            ${buildRow('Abandoned carts', recentAbandonedCarts.length)}
            ${buildRow('Newsletter signups', recentNewsletterSignups.length)}
          </table>

          <p style="color:#6b7280;font-size:12px;line-height:1.6;margin:0;">Service/product revenue is based on paid ServiceOrder records. CRM order revenue is based on CRMOrder value.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

    const result = await resend.emails.send({
      from: FROM,
      to: RECIPIENT,
      subject: `Daily KodeBase Summary — ${reportDate}`,
      html,
    });

    if (result.error) {
      return Response.json({ error: result.error.message }, { status: 500 });
    }

    return Response.json({
      success: true,
      sent_to: RECIPIENT,
      period_start: since.toISOString(),
      period_end: now.toISOString(),
      total_orders: totalOrders,
      paid_service_orders: recentPaidServiceOrders.length,
      crm_orders: recentCrmOrders.length,
      abandoned_carts: recentAbandonedCarts.length,
      newsletter_signups: recentNewsletterSignups.length,
      estimated_revenue: totalRevenue,
    });
  } catch (error) {
    console.error('sendDailyBusinessSummary error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});