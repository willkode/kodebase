import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Register an affiliate conversion when a referred user completes a purchase, signup, etc.
// Safe to call multiple times — uses order_id (or session_id) for idempotency.
//
// Body:
//   affiliate_code (required)         — captured from ?ref= cookie on frontend
//   visitor_id (required)             — frontend visitor id
//   conversion_type                   — 'purchase' | 'signup' | 'subscription' | 'upgrade' (default 'purchase')
//   conversion_amount                 — number, dollars (default 0)
//   order_id                          — external id (Stripe session id, ServiceOrder id, etc.) for dedupe
//   subscription_id                   — optional
//   referred_customer_email           — optional, used for self-referral check
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));

    const {
      affiliate_code,
      visitor_id,
      conversion_type = 'purchase',
      conversion_amount = 0,
      order_id = '',
      subscription_id = '',
      referred_customer_email = '',
    } = body || {};

    if (!affiliate_code || !visitor_id) {
      return Response.json({ ok: false, reason: 'missing_params' }, { status: 200 });
    }

    // Look up affiliate.
    const matches = await base44.asServiceRole.entities.Affiliate.filter({ affiliate_code });
    const affiliate = matches?.[0];
    if (!affiliate || affiliate.status !== 'approved') {
      return Response.json({ ok: false, reason: 'invalid_or_unapproved' }, { status: 200 });
    }

    // Idempotency: skip if a conversion already exists for this order_id + affiliate.
    if (order_id) {
      const existing = await base44.asServiceRole.entities.AffiliateConversion.filter({
        affiliate_id: affiliate.id,
        order_id,
      });
      if (existing && existing.length > 0) {
        return Response.json({ ok: true, duplicate: true, conversion_id: existing[0].id }, { status: 200 });
      }
    }

    // Find the referral record. Must still be active + not expired.
    const referralRows = await base44.asServiceRole.entities.AffiliateReferral.filter({
      affiliate_code,
      visitor_id,
    });
    const referral = referralRows?.[0];

    let disqualified = false;
    let disqReason = '';

    if (!referral) {
      disqualified = true;
      disqReason = 'No referral record found.';
    } else if (referral.status === 'expired' || (referral.attribution_expires_date && new Date(referral.attribution_expires_date) < new Date())) {
      disqualified = true;
      disqReason = 'Attribution expired (>90 days).';
    } else if (referral.status === 'disqualified') {
      disqualified = true;
      disqReason = 'Referral previously disqualified.';
    }

    // Self-referral check.
    if (referred_customer_email && affiliate.email && referred_customer_email.toLowerCase() === affiliate.email.toLowerCase()) {
      disqualified = true;
      disqReason = 'Self-referral not allowed.';
    }

    // Calculate commission.
    const amount = Number(conversion_amount) || 0;
    const rate = Number(affiliate.commission_rate || 10);
    const commissionType = affiliate.commission_type || 'percentage';
    let commission = 0;
    if (commissionType === 'fixed') {
      commission = rate;
    } else {
      commission = +(amount * (rate / 100)).toFixed(2);
    }

    const now = new Date().toISOString();
    const status = disqualified ? 'rejected' : 'pending';

    const conversion = await base44.asServiceRole.entities.AffiliateConversion.create({
      affiliate_id: affiliate.id,
      affiliate_code,
      referral_id: referral?.id || '',
      referred_customer_email,
      order_id,
      subscription_id,
      conversion_type,
      conversion_amount: amount,
      commission_amount: commission,
      commission_type: commissionType,
      commission_rate: rate,
      status,
      reason: disqualified ? disqReason : '',
      conversion_date: now,
      fraud_flag: disqualified,
      fraud_reason: disqualified ? disqReason : '',
    });

    if (!disqualified && referral) {
      await base44.asServiceRole.entities.AffiliateReferral.update(referral.id, {
        status: 'converted',
      });
    }

    return Response.json({
      ok: true,
      conversion_id: conversion.id,
      status,
      commission_amount: commission,
      disqualified,
      reason: disqReason,
    }, { status: 200 });
  } catch (error) {
    return Response.json({ ok: false, error: error.message }, { status: 200 });
  }
});