import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';
import { Resend } from 'npm:resend@3.2.0';

const resend = new Resend(Deno.env.get('RESEND_API_KEY'));
const FROM = 'KodeBase <noreply@kodebase.us>';
const CART_URL = 'https://kodebase.us/cart';

function formatItems(cart) {
  if (!cart.items || !Array.isArray(cart.items)) return '';
  return cart.items
    .map(
      (i) => `
        <tr>
          <td style="padding:12px;border-bottom:1px solid #1f2937;color:#d1d5db;">
            <strong style="color:#fff;">${i.service_name || i.serviceType || 'Item'}</strong>
            ${i.description ? `<br/><span style="color:#9ca3af;font-size:13px;">${i.description}</span>` : ''}
          </td>
          <td style="padding:12px;border-bottom:1px solid #1f2937;color:#fff;text-align:right;font-weight:600;">
            $${((i.amount_cents || 0) / 100).toFixed(2)}
          </td>
        </tr>`
    )
    .join('');
}

function buildEmail({ stage, cart }) {
  const firstName = (cart.full_name || '').split(' ')[0] || 'there';
  const total = `$${((cart.total_cents || 0) / 100).toFixed(2)}`;

  const headlines = {
    '1h': {
      subject: `${firstName}, you left something behind 🛒`,
      heading: 'You left something behind',
      sub: 'Your cart is still waiting for you. Pick up right where you left off.',
      cta: 'Complete My Order',
      tone: '',
    },
    '24h': {
      subject: `Still thinking it over? Your cart is waiting`,
      heading: 'Still on the fence?',
      sub: 'Your cart is saved. We held your spot — but it won\'t stay forever.',
      cta: 'Return to Cart',
      tone: 'If you have questions about any of the services in your cart, just reply to this email and Will will personally get back to you.',
    },
    '72h': {
      subject: `Last chance — your cart is about to expire`,
      heading: 'Last chance',
      sub: 'This is the final reminder for your cart. After this, it\'s gone.',
      cta: 'Checkout Now',
      tone: 'No pressure — but if something\'s holding you back, hit reply and let us know. We\'re happy to answer any questions.',
    },
  };

  const c = headlines[stage];

  const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"/><title>${c.subject}</title></head>
<body style="margin:0;padding:0;background:#0a0e17;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0e17;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#111827;border:1px solid #1f2937;border-radius:12px;overflow:hidden;">
        <tr><td style="background:linear-gradient(90deg,#dc2626,#f97316);height:4px;"></td></tr>
        <tr><td style="padding:40px 32px 24px;">
          <img src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png" alt="KodeBase" style="height:36px;width:auto;display:block;margin-bottom:24px;"/>
          <h1 style="color:#fff;font-size:28px;margin:0 0 12px;font-weight:700;">${c.heading}</h1>
          <p style="color:#9ca3af;font-size:16px;line-height:1.6;margin:0 0 24px;">Hey ${firstName}, ${c.sub}</p>

          <table width="100%" cellpadding="0" cellspacing="0" style="background:#0d1117;border:1px solid #1f2937;border-radius:8px;margin:24px 0;">
            ${formatItems(cart)}
            <tr>
              <td style="padding:16px 12px;color:#9ca3af;text-transform:uppercase;font-size:12px;letter-spacing:1px;">Total</td>
              <td style="padding:16px 12px;text-align:right;color:#fff;font-size:20px;font-weight:700;">${total}</td>
            </tr>
          </table>

          <table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:8px 0 24px;">
            <a href="${CART_URL}" style="display:inline-block;background:#dc2626;color:#fff;padding:14px 36px;border-radius:8px;text-decoration:none;font-weight:600;font-size:16px;">${c.cta}</a>
          </td></tr></table>

          ${c.tone ? `<p style="color:#9ca3af;font-size:14px;line-height:1.6;margin:24px 0 0;border-top:1px solid #1f2937;padding-top:24px;">${c.tone}</p>` : ''}
        </td></tr>
        <tr><td style="padding:24px 32px;background:#0d1117;border-top:1px solid #1f2937;">
          <p style="color:#6b7280;font-size:12px;margin:0;text-align:center;line-height:1.6;">
            You're getting this because you started a checkout at KodeBase.<br/>
            <a href="https://kodebase.us" style="color:#6b7280;">kodebase.us</a> — Built by Will Kode
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  return { subject: c.subject, html };
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    // Allow admin manual trigger OR scheduled automation
    let isManual = false;
    let currentUser = null;
    try {
      currentUser = await base44.auth.me();
      isManual = currentUser?.role === 'admin';
    } catch (e) {
      // scheduled automation - no user context
    }

    // Admin test mode: send a single reminder email immediately for a specific cart+stage
    let body = {};
    try { body = await req.json(); } catch (_e) { /* no body */ }
    if (body?.testCartId && body?.testStage && currentUser?.role === 'admin') {
      const cart = await base44.asServiceRole.entities.AbandonedCart.filter({ id: body.testCartId });
      if (!cart || cart.length === 0) {
        return Response.json({ error: 'Cart not found' }, { status: 404 });
      }
      const stage = ['1h', '24h', '72h'].includes(body.testStage) ? body.testStage : '1h';
      const { subject, html } = buildEmail({ stage, cart: cart[0] });
      const result = await resend.emails.send({ from: FROM, to: cart[0].email, subject, html });
      if (result.error) {
        return Response.json({ error: result.error.message }, { status: 500 });
      }
      return Response.json({ success: true, test: true, stage, sent_to: cart[0].email });
    }

    const now = Date.now();
    const oneHourAgo = new Date(now - 60 * 60 * 1000).toISOString();
    const twentyFourHoursAgo = new Date(now - 24 * 60 * 60 * 1000).toISOString();
    const seventyTwoHoursAgo = new Date(now - 72 * 60 * 60 * 1000).toISOString();
    const sevenDaysAgo = new Date(now - 7 * 24 * 60 * 60 * 1000).toISOString();

    // Pull all active+abandoned carts from the last 7 days
    const allCarts = await base44.asServiceRole.entities.AbandonedCart.list('-last_activity_at', 500);
    const candidates = allCarts.filter(
      (c) =>
        ['active', 'abandoned'].includes(c.status) &&
        c.last_activity_at &&
        c.last_activity_at >= sevenDaysAgo
    );

    const results = { sent_1h: 0, sent_24h: 0, sent_72h: 0, expired: 0, failed: 0, errors: [] };

    for (const cart of candidates) {
      try {
        const lastActivity = cart.last_activity_at;
        let stage = null;

        // 72h - final reminder + mark expired after sending
        if (
          !cart.reminder_72h_sent &&
          cart.reminder_24h_sent &&
          lastActivity <= seventyTwoHoursAgo
        ) {
          stage = '72h';
        }
        // 24h
        else if (
          !cart.reminder_24h_sent &&
          cart.reminder_1h_sent &&
          lastActivity <= twentyFourHoursAgo
        ) {
          stage = '24h';
        }
        // 1h
        else if (!cart.reminder_1h_sent && lastActivity <= oneHourAgo) {
          stage = '1h';
        }

        if (!stage) continue;

        const { subject, html } = buildEmail({ stage, cart });
        const result = await resend.emails.send({
          from: FROM,
          to: cart.email,
          subject,
          html,
        });

        if (result.error) {
          results.failed++;
          results.errors.push(`${cart.email}: ${result.error.message}`);
          continue;
        }

        const updates = { last_reminder_stage: stage };
        const nowISO = new Date().toISOString();
        if (stage === '1h') {
          updates.reminder_1h_sent = true;
          updates.reminder_1h_sent_at = nowISO;
          updates.status = 'abandoned';
          results.sent_1h++;
        } else if (stage === '24h') {
          updates.reminder_24h_sent = true;
          updates.reminder_24h_sent_at = nowISO;
          results.sent_24h++;
        } else if (stage === '72h') {
          updates.reminder_72h_sent = true;
          updates.reminder_72h_sent_at = nowISO;
          updates.status = 'expired';
          results.sent_72h++;
          results.expired++;
        }
        // remove last_reminder_stage (not in schema)
        delete updates.last_reminder_stage;

        await base44.asServiceRole.entities.AbandonedCart.update(cart.id, updates);
      } catch (err) {
        results.failed++;
        results.errors.push(`${cart.email}: ${err.message}`);
      }
    }

    return Response.json({ success: true, manual: isManual, ...results });
  } catch (error) {
    console.error('sendAbandonedCartReminders error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});