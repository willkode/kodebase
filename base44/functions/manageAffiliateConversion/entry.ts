import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only: approve or reject a conversion. Updates affiliate unpaid_earnings + total_earnings.
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await req.json().catch(() => ({}));
    const { conversion_id, action, reason } = body || {};

    if (!conversion_id || !action) {
      return Response.json({ error: 'Missing conversion_id or action' }, { status: 400 });
    }

    const conversion = await base44.asServiceRole.entities.AffiliateConversion.filter({ id: conversion_id });
    const conv = conversion?.[0];
    if (!conv) return Response.json({ error: 'Conversion not found' }, { status: 404 });

    if (conv.status === 'paid') {
      return Response.json({ error: 'Cannot modify a paid conversion' }, { status: 400 });
    }

    const now = new Date().toISOString();
    const commission = Number(conv.commission_amount || 0);

    if (action === 'approve') {
      if (conv.status === 'approved') {
        return Response.json({ ok: true, message: 'Already approved' });
      }
      await base44.asServiceRole.entities.AffiliateConversion.update(conversion_id, {
        status: 'approved',
        approval_date: now,
      });
      // Increment affiliate unpaid + total earnings.
      const affRows = await base44.asServiceRole.entities.Affiliate.filter({ id: conv.affiliate_id });
      const aff = affRows?.[0];
      if (aff) {
        await base44.asServiceRole.entities.Affiliate.update(aff.id, {
          unpaid_earnings: Number(aff.unpaid_earnings || 0) + commission,
          total_earnings: Number(aff.total_earnings || 0) + commission,
          total_conversions: Number(aff.total_conversions || 0) + (conv.status === 'pending' ? 1 : 0),
        });
      }
    } else if (action === 'reject') {
      // If previously approved, deduct from unpaid + total earnings.
      if (conv.status === 'approved') {
        const affRows = await base44.asServiceRole.entities.Affiliate.filter({ id: conv.affiliate_id });
        const aff = affRows?.[0];
        if (aff) {
          await base44.asServiceRole.entities.Affiliate.update(aff.id, {
            unpaid_earnings: Math.max(0, Number(aff.unpaid_earnings || 0) - commission),
            total_earnings: Math.max(0, Number(aff.total_earnings || 0) - commission),
            total_conversions: Math.max(0, Number(aff.total_conversions || 0) - 1),
          });
        }
      }
      await base44.asServiceRole.entities.AffiliateConversion.update(conversion_id, {
        status: 'rejected',
        reason: reason || '',
      });
    } else {
      return Response.json({ error: 'Invalid action' }, { status: 400 });
    }

    return Response.json({ ok: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});