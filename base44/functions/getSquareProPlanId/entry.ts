import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

// Admin-only utility: lists Square subscription plans and returns the
// "KodeBase - Pro Membership" plan + variation IDs.
// Used to verify the catalog before creating subscription checkouts.

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (user.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const accessToken = Deno.env.get('SQUARE_ACCESS_TOKEN');
    const environment = Deno.env.get('SQUARE_ENVIRONMENT') || 'production';
    if (!accessToken) {
      return Response.json({ error: 'SQUARE_ACCESS_TOKEN not configured' }, { status: 500 });
    }

    const baseUrl = environment === 'sandbox'
      ? 'https://connect.squareupsandbox.com'
      : 'https://connect.squareup.com';

    // Search the Square catalog for SUBSCRIPTION_PLAN objects.
    const searchRes = await fetch(`${baseUrl}/v2/catalog/search`, {
      method: 'POST',
      headers: {
        'Square-Version': '2024-12-18',
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        object_types: ['SUBSCRIPTION_PLAN', 'SUBSCRIPTION_PLAN_VARIATION'],
        include_related_objects: true,
        limit: 100,
      }),
    });

    const searchData = await searchRes.json();
    if (!searchRes.ok) {
      return Response.json({ error: 'Square API error', details: searchData }, { status: 500 });
    }

    const objects = searchData.objects || [];
    const related = searchData.related_objects || [];
    const all = [...objects, ...related];

    // Find the plan by name.
    const plan = all.find(o =>
      o.type === 'SUBSCRIPTION_PLAN' &&
      o.subscription_plan_data?.name?.toLowerCase().includes('kodebase') &&
      o.subscription_plan_data?.name?.toLowerCase().includes('pro')
    );

    if (!plan) {
      return Response.json({
        error: 'Plan "KodeBase - Pro Membership" not found',
        available_plans: all
          .filter(o => o.type === 'SUBSCRIPTION_PLAN')
          .map(p => ({ id: p.id, name: p.subscription_plan_data?.name })),
      }, { status: 404 });
    }

    // Find variations linked to this plan.
    const variations = all.filter(o =>
      o.type === 'SUBSCRIPTION_PLAN_VARIATION' &&
      o.subscription_plan_variation_data?.subscription_plan_id === plan.id
    );

    return Response.json({
      plan_id: plan.id,
      plan_name: plan.subscription_plan_data?.name,
      variations: variations.map(v => ({
        id: v.id,
        name: v.subscription_plan_variation_data?.name,
        phases: v.subscription_plan_variation_data?.phases,
      })),
    });
  } catch (error) {
    console.error('getSquareProPlanId error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});