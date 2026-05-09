import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

// PUBLIC version of createProSubscription — used on the /pro-membership landing page
// where a visitor may not yet be signed in (Flow A: Pay → Signup → Auto-Pro).
//
// Accepts optional email in the request body. Pre-fills it on Square checkout so the
// webhook can match the resulting subscription back to a KodeBase account by email.
//
// Security note: this endpoint only generates a payment link — no account state is
// changed here. Pro is only granted when Square's webhook fires with an ACTIVE
// subscription event, which requires real money to change hands.
//
// Plan ID: SCV6WVQHDOHLQOMTT64G5W3I
// Plan Variation ID: RFED4PV5NIEYWQ5VZPXYEIGU
// Catalog Item Variation ID (priced $15/mo): Y52UXY2UUCMNDK66HQ5ZG3HA

const PRO_ITEM_VARIATION_ID = 'Y52UXY2UUCMNDK66HQ5ZG3HA';
const PRO_PLAN_VARIATION_ID = 'RFED4PV5NIEYWQ5VZPXYEIGU';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    // Try to read the current user (optional — public endpoint).
    let currentUserEmail = null;
    try {
      const user = await base44.auth.me();
      currentUserEmail = user?.email || null;
    } catch (_e) { /* not signed in — that's fine */ }

    let body = {};
    try { body = await req.json(); } catch (_e) { /* no body — fine */ }

    // Prefer authenticated email > body-supplied email.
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

    const redirectUrl = `${origin}/pro-membership?upgrade=success`;

    const orderBody = {
      idempotency_key: crypto.randomUUID(),
      order: {
        location_id: locationId,
        line_items: [
          {
            quantity: '1',
            catalog_object_id: PRO_ITEM_VARIATION_ID,
          },
        ],
        metadata: {
          kb_user_email: emailValid ? rawEmail : '',
          kb_purpose: 'pro_subscription_public',
        },
      },
      checkout_options: {
        redirect_url: redirectUrl,
        ask_for_shipping_address: false,
        subscription_plan_id: PRO_PLAN_VARIATION_ID,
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
      console.error('Public Pro checkout error:', res.status, JSON.stringify(data));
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
    console.error('createProSubscriptionPublic error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});