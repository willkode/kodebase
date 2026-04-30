import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json();
    const { email, full_name, items, session_id } = body;

    if (!email || !items || !Array.isArray(items) || items.length === 0) {
      return Response.json({ error: 'Email and items required' }, { status: 400 });
    }

    const cleanEmail = String(email).trim().toLowerCase();
    if (!cleanEmail.includes('@')) {
      return Response.json({ error: 'Invalid email' }, { status: 400 });
    }

    // Get current user if available (won't throw - just optional)
    let userId = null;
    try {
      const user = await base44.auth.me();
      userId = user?.id || null;
    } catch (e) {
      // not logged in, that's fine
    }

    const total_cents = items.reduce((sum, i) => sum + (i.amount_cents || 0), 0);
    const items_summary = items
      .map(i => `${i.service_name || i.serviceType || 'Item'} - $${((i.amount_cents || 0) / 100).toFixed(2)}`)
      .join(', ');

    const now = new Date().toISOString();

    // Look for existing active cart for this email
    const existing = await base44.asServiceRole.entities.AbandonedCart.filter({
      email: cleanEmail,
      status: 'active',
    });

    if (existing.length > 0) {
      // Update most recent
      const cart = existing[0];
      await base44.asServiceRole.entities.AbandonedCart.update(cart.id, {
        items,
        items_summary,
        total_cents,
        full_name: full_name || cart.full_name,
        user_id: userId || cart.user_id,
        last_activity_at: now,
        session_id: session_id || cart.session_id,
      });
      return Response.json({ success: true, id: cart.id, updated: true });
    }

    // Create new
    const created = await base44.asServiceRole.entities.AbandonedCart.create({
      email: cleanEmail,
      full_name: full_name || '',
      user_id: userId,
      items,
      items_summary,
      total_cents,
      status: 'active',
      last_activity_at: now,
      session_id: session_id || '',
    });

    return Response.json({ success: true, id: created.id, created: true });
  } catch (error) {
    console.error('saveAbandonedCart error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});