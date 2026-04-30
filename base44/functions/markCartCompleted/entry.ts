import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { email } = await req.json();

    if (!email) {
      return Response.json({ error: 'Email required' }, { status: 400 });
    }

    const cleanEmail = String(email).trim().toLowerCase();

    // Find active or abandoned carts for this email
    const carts = await base44.asServiceRole.entities.AbandonedCart.filter({
      email: cleanEmail,
    });

    const toUpdate = carts.filter(c => ['active', 'abandoned'].includes(c.status));
    const now = new Date().toISOString();

    for (const cart of toUpdate) {
      const wasAbandoned = cart.status === 'abandoned' || cart.reminder_1h_sent;
      await base44.asServiceRole.entities.AbandonedCart.update(cart.id, {
        status: wasAbandoned ? 'recovered' : 'completed',
        recovered_at: now,
      });
    }

    return Response.json({ success: true, updated: toUpdate.length });
  } catch (error) {
    console.error('markCartCompleted error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});