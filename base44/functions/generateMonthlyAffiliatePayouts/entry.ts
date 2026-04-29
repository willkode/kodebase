import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only: generate payout records for all approved unpaid conversions in a given month.
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await req.json().catch(() => ({}));
    const month = Number(body?.month);
    const year = Number(body?.year);
    if (!month || !year || month < 1 || month > 12) {
      return Response.json({ error: 'Invalid month/year' }, { status: 400 });
    }

    // Read minimum payout threshold from settings (default $100).
    let minPayout = 100;
    try {
      const settings = await base44.asServiceRole.entities.AffiliateSettings.list();
      if (settings?.[0]?.minimum_payout_amount !== undefined) {
        minPayout = Number(settings[0].minimum_payout_amount);
      }
    } catch { /* use default */ }

    const periodStart = new Date(Date.UTC(year, month - 1, 1));
    const periodEnd = new Date(Date.UTC(year, month, 0, 23, 59, 59)); // last day of month

    // Pull all approved unpaid conversions.
    const allConversions = await base44.asServiceRole.entities.AffiliateConversion.filter({ status: 'approved' });
    const inPeriod = (allConversions || []).filter((c) => {
      const d = c.conversion_date ? new Date(c.conversion_date) : (c.created_date ? new Date(c.created_date) : null);
      if (!d) return false;
      return d >= periodStart && d <= periodEnd;
    });

    // Group by affiliate.
    const byAffiliate = {};
    for (const c of inPeriod) {
      if (!byAffiliate[c.affiliate_id]) byAffiliate[c.affiliate_id] = [];
      byAffiliate[c.affiliate_id].push(c);
    }

    const created = [];
    const skipped = [];

    for (const [affiliateId, convs] of Object.entries(byAffiliate)) {
      const totalCommission = convs.reduce((sum, c) => sum + Number(c.commission_amount || 0), 0);
      const grossRevenue = convs.reduce((sum, c) => sum + Number(c.conversion_amount || 0), 0);

      if (totalCommission < minPayout) {
        skipped.push({ affiliate_id: affiliateId, total_commission: totalCommission, reason: `Below minimum ($${minPayout})` });
        continue;
      }

      // Skip if a payout for this period already exists for this affiliate.
      const existing = await base44.asServiceRole.entities.AffiliatePayout.filter({
        affiliate_id: affiliateId,
        payout_month: month,
        payout_year: year,
      });
      if (existing && existing.length > 0) {
        skipped.push({ affiliate_id: affiliateId, total_commission: totalCommission, reason: 'Payout already exists' });
        continue;
      }

      const aff = (await base44.asServiceRole.entities.Affiliate.filter({ id: affiliateId }))?.[0];

      const payout = await base44.asServiceRole.entities.AffiliatePayout.create({
        affiliate_id: affiliateId,
        payout_month: month,
        payout_year: year,
        period_start: periodStart.toISOString().slice(0, 10),
        period_end: periodEnd.toISOString().slice(0, 10),
        total_conversions: convs.length,
        gross_referred_revenue: grossRevenue,
        total_commission: totalCommission,
        payout_method: aff?.payout_method || 'paypal',
        payout_email: aff?.payout_email || '',
        status: 'pending_review',
      });

      // Attach payout_id to conversions (still status=approved until paid).
      for (const c of convs) {
        await base44.asServiceRole.entities.AffiliateConversion.update(c.id, { payout_id: payout.id });
      }

      created.push({ affiliate_id: affiliateId, payout_id: payout.id, total_commission: totalCommission });
    }

    return Response.json({ ok: true, created, skipped, period: { month, year } });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});