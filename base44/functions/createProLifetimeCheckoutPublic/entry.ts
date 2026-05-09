import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

// Public endpoint to start Square checkout for the LIFETIME Pro membership ($25 one-time).
// Mirrors createProSubscriptionPublic but uses a one-time line item instead of a subscription plan.
//
// Catalog Item Variation ID (priced $25 one-time): RDN4Y2MOJ2PJD65NQCTSUL3V
// Item ID: STHGVUISLLYTTW22GTIZWW3H
//
// Security note: this endpoint only generates a payment link — no account state is changed
// here. Lifetime Pro is only granted when Square's webhook fires with a COMPLETED payment
// matching kb_purpose=pro_lifetime.

const LIFETIME_VARIATION_ID = 'RDN4Y2MOJ2PJD65NQCTSUL3V';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    let currentUserEmail = null;
    try {
      const user = await base44.auth.me();
      currentUserEmail = user?.email || null;
    } catch (_e) { /* not signed in — fine */ }

    let body = {};
    try { body = await req.json(); } catch (_e) { /* no body — fine */ }

    const rawEmail = (currentUserEmail || body?.email || '').toString().trim().toLowerCase();
    const emailValid = rawEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail);

    const accessToken = Deno.env.get('SQUARE_ACCESS_TOKEN');
    const locationId = Deno.env.get('SQUARE_LOCATION_ID');
    const environment = (Deno.env.get('SQUARE_ENVIRONMENT') || 'sandbox').toLowerCase();

    if (!accessToken || !locationId) {
      return Response.json({ error: 'Square not configured' }, { status: 500 });
    }

    const apiBase = environment === 'production'
      ? 'https://connect.squareup.com'
      : 'https://connect.squareupsandbox.com';

    const origin = req.headers.get('origin')
      || req.headers.get('referer')?.replace(/\/[^/]*$/, '')
      || 'https://kodebase.us';

    const redirectUrl = `${origin}/pro-membership?upgrade=success&plan=lifetime`;

    const orderBody = {
      idempotency_key: crypto.randomUUID(),
      order: {
        location_id: locationId,
        line_items: [
          {
            quantity: '1',
            catalog_object_id: LIFETIME_VARIATION_ID,
          },
        ],
        metadata: {
          kb_user_email: emailValid ? rawEmail : '',
          kb_purpose: 'pro_lifetime',
        },
      },
      checkout_options: {
        redirect_url: redirectUrl,
        ask_for_shipping_address: false,
      },
    };

    if (emailValid) {
      orderBody.pre_populated_data = { buyer_email: rawEmail };
    }

    const res = await fetch(`${apiBase}/v2/online-checkout/payment-links`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'Square-Version': '2024-12-18',
      },
      body: JSON.stringify(orderBody),
    });

    const data = await res.json();
    if (!res.ok) {
      console.error('Lifetime checkout error:', res.status, JSON.stringify(data));
      const firstErr = data?.errors?.[0];
      return Response.json({ error: firstErr?.detail || 'Checkout error' }, { status: 502 });
    }

    const paymentLink = data.payment_link;
    if (!paymentLink?.url) {
      return Response.json({ error: 'No checkout URL returned' }, { status: 502 });
    }

    return Response.json({
      url: paymentLink.url,
      payment_link_id: paymentLink.id,
    });
  } catch (error) {
    console.error('createProLifetimeCheckoutPublic error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});