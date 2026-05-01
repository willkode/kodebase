import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only: update status / notes on a CIRecommendation.
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'forbidden' }, { status: 403 });
    }

    let body = {};
    if (req.method === 'POST') { try { body = await req.json(); } catch { /* noop */ } }
    const { id, status, admin_notes } = body || {};
    if (!id) return Response.json({ error: 'missing_id' }, { status: 400 });

    const allowed = ['new', 'acknowledged', 'in_progress', 'implemented', 'dismissed'];
    const patch = {};
    if (status && allowed.includes(status)) patch.status = status;
    if (typeof admin_notes === 'string') patch.admin_notes = admin_notes;
    if (Object.keys(patch).length === 0) {
      return Response.json({ error: 'nothing_to_update' }, { status: 400 });
    }

    const updated = await base44.asServiceRole.entities.CIRecommendation.update(id, patch);
    return Response.json({ ok: true, recommendation: updated });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});