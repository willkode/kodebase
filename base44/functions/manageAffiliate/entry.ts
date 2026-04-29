import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only: approve, reject, suspend, reactivate, or update affiliate commission settings.
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await req.json().catch(() => ({}));
    const { affiliate_id, action, reason, admin_notes, commission_type, commission_rate } = body || {};

    if (!affiliate_id || !action) {
      return Response.json({ error: 'Missing affiliate_id or action' }, { status: 400 });
    }

    const updates = {};
    const now = new Date().toISOString();

    switch (action) {
      case 'approve':
        updates.status = 'approved';
        updates.approved_date = now;
        if (admin_notes) updates.admin_notes = admin_notes;
        break;
      case 'reject':
        updates.status = 'rejected';
        updates.rejection_reason = reason || '';
        break;
      case 'suspend':
        updates.status = 'suspended';
        updates.suspended_date = now;
        if (admin_notes) updates.admin_notes = admin_notes;
        break;
      case 'reactivate':
        updates.status = 'approved';
        break;
      case 'update_commission':
        if (commission_type) updates.commission_type = commission_type;
        if (commission_rate !== undefined && commission_rate !== null) updates.commission_rate = Number(commission_rate);
        break;
      case 'update_notes':
        updates.admin_notes = admin_notes || '';
        break;
      default:
        return Response.json({ error: 'Invalid action' }, { status: 400 });
    }

    const updated = await base44.asServiceRole.entities.Affiliate.update(affiliate_id, updates);
    return Response.json({ ok: true, affiliate: updated });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});