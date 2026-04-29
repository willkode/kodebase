import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only: mark payout as paid, hold, or fail.
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await req.json().catch(() => ({}));
    const { payout_id, action, payment_reference, admin_notes } = body || {};
    if (!payout_id || !action) {
      return Response.json({ error: 'Missing payout_id or action' }, { status: 400 });
    }

    const payoutRows = await base44.asServiceRole.entities.AffiliatePayout.filter({ id: payout_id });
    const payout = payoutRows?.[0];
    if (!payout) return Response.json({ error: 'Payout not found' }, { status: 404 });

    const now = new Date().toISOString();

    if (action === 'mark_paid') {
      if (payout.status === 'paid') return Response.json({ ok: true, message: 'Already paid' });

      await base44.asServiceRole.entities.AffiliatePayout.update(payout_id, {
        status: 'paid',
        paid_date: now,
        payment_reference: payment_reference || '',
      });

      // Mark all attached conversions as paid.
      const convs = await base44.asServiceRole.entities.AffiliateConversion.filter({ payout_id });
      for (const c of (convs || [])) {
        await base44.asServiceRole.entities.AffiliateConversion.update(c.id, { status: 'paid' });
      }

      // Move affiliate unpaid_earnings -> paid_earnings.
      const aff = (await base44.asServiceRole.entities.Affiliate.filter({ id: payout.affiliate_id }))?.[0];
      if (aff) {
        const total = Number(payout.total_commission || 0);
        await base44.asServiceRole.entities.Affiliate.update(aff.id, {
          unpaid_earnings: Math.max(0, Number(aff.unpaid_earnings || 0) - total),
          paid_earnings: Number(aff.paid_earnings || 0) + total,
          last_payout_date: now,
        });
      }
    } else if (action === 'hold') {
      await base44.asServiceRole.entities.AffiliatePayout.update(payout_id, {
        status: 'held',
        admin_notes: admin_notes || payout.admin_notes || '',
      });
    } else if (action === 'fail') {
      await base44.asServiceRole.entities.AffiliatePayout.update(payout_id, {
        status: 'failed',
        admin_notes: admin_notes || payout.admin_notes || '',
      });
    } else if (action === 'approve') {
      await base44.asServiceRole.entities.AffiliatePayout.update(payout_id, {
        status: 'approved',
        approved_date: now,
      });
    } else {
      return Response.json({ error: 'Invalid action' }, { status: 400 });
    }

    return Response.json({ ok: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});