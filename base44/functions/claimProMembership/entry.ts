import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

// Safety net for Flow A (Pay → Signup → Auto-Pro):
// If a user paid at Square with one email but signed up at KodeBase with a different one,
// this lets the signed-in user claim their Pro by entering the email they used at Square.
//
// We query the Square Subscriptions API for an ACTIVE subscription matching that email,
// and if found, mirror it onto the CURRENT signed-in user's UserCredits record.
//
// Security:
//   - Requires authentication (current user is the recipient of Pro).
//   - Only considers ACTIVE/PENDING subscriptions on the KodeBase Pro plan variation.
//   - We never trust the claimed email for anything other than looking up the Square sub.
//   - The Pro flag is only applied to the AUTHENTICATED user's record.
//
// Note: same Pro Plan Variation ID used in createProSubscription.
const PRO_PLAN_VARIATION_ID = 'RFED4PV5NIEYWQ5VZPXYEIGU';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    let body = {};
    try { body = await req.json(); } catch (_e) { /* ignore */ }

    const claimedEmail = (body?.email || '').toString().trim().toLowerCase();
    if (!claimedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(claimedEmail)) {
      return Response.json({ error: 'A valid email is required' }, { status: 400 });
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

    // 1. Find a Square customer by email
    const custRes = await fetch(`${apiBase}/v2/customers/search`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'Square-Version': '2024-12-18',
      },
      body: JSON.stringify({
        query: { filter: { email_address: { exact: claimedEmail } } },
        limit: 5,
      }),
    });
    const custData = await custRes.json();
    if (!custRes.ok) {
      console.error('Square customer search error:', custRes.status, JSON.stringify(custData));
      return Response.json({ error: 'Square lookup failed' }, { status: 502 });
    }

    const customers = custData?.customers || [];
    if (customers.length === 0) {
      return Response.json({
        ok: false,
        reason: 'no_customer',
        message: 'No Square customer found for that email. Double-check the address you used at checkout.',
      }, { status: 200 });
    }

    // 2. For each customer, look for an ACTIVE/PENDING subscription on our Pro plan
    let matchedSubscription = null;
    for (const customer of customers) {
      const subRes = await fetch(`${apiBase}/v2/subscriptions/search`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
          'Square-Version': '2024-12-18',
        },
        body: JSON.stringify({
          query: {
            filter: {
              customer_ids: [customer.id],
              location_ids: [locationId],
            },
          },
        }),
      });
      const subData = await subRes.json();
      if (!subRes.ok) {
        console.error('Square subscription search error:', subRes.status, JSON.stringify(subData));
        continue;
      }
      const subs = subData?.subscriptions || [];
      const match = subs.find(s =>
        (s.status === 'ACTIVE' || s.status === 'PENDING') &&
        s.plan_variation_id === PRO_PLAN_VARIATION_ID
      );
      if (match) {
        matchedSubscription = match;
        break;
      }
    }

    // 2b. If no subscription found, also check for a LIFETIME (one-time) order for this email.
    let matchedLifetimeOrderId = null;
    if (!matchedSubscription && customers.length > 0) {
      for (const customer of customers) {
        try {
          const ordersRes = await fetch(`${apiBase}/v2/orders/search`, {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
              'Square-Version': '2024-12-18',
            },
            body: JSON.stringify({
              location_ids: [locationId],
              query: {
                filter: {
                  customer_filter: { customer_ids: [customer.id] },
                  state_filter: { states: ['COMPLETED'] },
                },
              },
              limit: 50,
            }),
          });
          const ordersData = await ordersRes.json();
          if (!ordersRes.ok) continue;
          const orders = ordersData?.orders || [];
          const lifetimeOrder = orders.find(o => o?.metadata?.kb_purpose === 'pro_lifetime');
          if (lifetimeOrder) {
            matchedLifetimeOrderId = lifetimeOrder.id;
            break;
          }
        } catch (_e) { /* keep looking */ }
      }
    }

    if (!matchedSubscription && !matchedLifetimeOrderId) {
      return Response.json({
        ok: false,
        reason: 'no_subscription',
        message: 'No active Pro subscription or lifetime purchase found on that email. If you just paid, please wait a minute and try again.',
      }, { status: 200 });
    }

    // 3. Apply Pro to the AUTHENTICATED user's UserCredits record
    const userEmail = (user.email || '').toLowerCase();
    let records = await base44.asServiceRole.entities.UserCredits.filter({ user_email: userEmail });
    let record = records?.[0];
    if (!record) {
      record = await base44.asServiceRole.entities.UserCredits.create({
        user_email: userEmail,
        plan: 'free',
        balance: 50,
        monthly_allotment: 50,
        last_reset_date: new Date().toISOString(),
        lifetime_used: 0,
        subscription_status: 'none',
      });
    }

    const updates = { plan: 'pro', subscription_ends_at: null };
    if (matchedLifetimeOrderId) {
      updates.lifetime = true;
      updates.lifetime_purchased_at = new Date().toISOString();
      updates.lifetime_square_order_id = matchedLifetimeOrderId;
      updates.subscription_status = 'lifetime';
    } else {
      updates.subscription_status = 'active';
      updates.stripe_subscription_id = matchedSubscription.id;
    }

    await base44.asServiceRole.entities.UserCredits.update(record.id, updates);

    try {
      await base44.asServiceRole.entities.CreditTransaction.create({
        user_email: userEmail,
        tool: 'system',
        action: matchedLifetimeOrderId ? 'lifetime_claim' : 'subscription_claim',
        credits: 0,
        balance_after: record.balance,
        type: 'subscription_grant',
        notes: matchedLifetimeOrderId
          ? `Lifetime Pro claimed via /pro-membership. Square order ${matchedLifetimeOrderId} (paid email: ${claimedEmail})`
          : `Pro claimed via /pro-membership. Square sub ${matchedSubscription.id} (paid email: ${claimedEmail})`,
      });
    } catch (txErr) {
      console.error('CreditTransaction log failed (non-blocking):', txErr.message);
    }

    return Response.json({
      ok: true,
      message: matchedLifetimeOrderId
        ? 'Lifetime Pro membership applied to your account.'
        : 'Pro membership applied to your account.',
      subscription_id: matchedSubscription?.id || null,
      lifetime_order_id: matchedLifetimeOrderId,
    });
  } catch (error) {
    console.error('claimProMembership error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});