import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

// Creates a Square hosted checkout link for the "KodeBase - Pro Membership" subscription.
// Plan ID: SCV6WVQHDOHLQOMTT64G5W3I
// Plan Variation ID: RFED4PV5NIEYWQ5VZPXYEIGU
// Catalog Item Variation ID (priced $15/mo): Y52UXY2UUCMNDK66HQ5ZG3HA
// On successful payment, the squareWebhook flips the user's UserCredits.plan to 'pro'.

const PRO_ITEM_VARIATION_ID = 'Y52UXY2UUCMNDK66HQ5ZG3HA';
const PRO_PLAN_VARIATION_ID = 'RFED4PV5NIEYWQ5VZPXYEIGU';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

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

    const redirectUrl = `${origin}/Settings?upgrade=success`;

    const body = {
      idempotency_key: crypto.randomUUID(),
      order: {
        location_id: locationId,
        line_items: [
          {
            quantity: '1',
            catalog_object_id: PRO_ITEM_VARIATION_ID,
          },
        ],
        // Tag the order with the user's email so the webhook can match the subscription back.
        metadata: {
          kb_user_email: user.email,
          kb_purpose: 'pro_subscription',
        },
      },
      checkout_options: {
        redirect_url: redirectUrl,
        ask_for_shipping_address: false,
        subscription_plan_id: PRO_PLAN_VARIATION_ID,
      },
      pre_populated_data: {
        buyer_email: user.email,
      },
    };

    const res = await fetch(`${apiBase}/v2/online-checkout/payment-links`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'Square-Version': '2024-12-18',
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    if (!res.ok) {
      console.error('Square subscription checkout error:', res.status, JSON.stringify(data));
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
    console.error('createProSubscription error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});