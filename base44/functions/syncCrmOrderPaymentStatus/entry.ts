import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only. Reconciles CRM with ServiceOrder payment status.
// For every ServiceOrder where payment_status === 'paid':
//   - find or create a CRMContact by email
//   - find an existing CRMOrder tagged stripe_session_id="square:<service_order_id>" or
//     "stripe:<stripe_session_id>" — if found and not completed, mark completed
//   - otherwise create a new completed CRMOrder
// Returns counts.

async function syncOne(base44, order, refKey) {
    const email = (order.email || '').toLowerCase();
    if (!email) return { skipped: true };

    let contact;
    const existingContacts = await base44.asServiceRole.entities.CRMContact.filter({ email });
    if (existingContacts && existingContacts.length > 0) {
        contact = existingContacts[0];
    } else {
        const fullName = order.full_name || '';
        const parts = fullName.trim().split(/\s+/);
        contact = await base44.asServiceRole.entities.CRMContact.create({
            first_name: parts[0] || '',
            last_name: parts.slice(1).join(' ') || '',
            full_name: fullName,
            email,
            status: 'client',
            relationship_temperature: 'warm',
            source: 'payment sync',
            last_contact_date: new Date().toISOString(),
        });
    }

    const existingCrmOrders = await base44.asServiceRole.entities.CRMOrder.filter({
        stripe_session_id: refKey,
    });

    if (existingCrmOrders && existingCrmOrders.length > 0) {
        const crmOrder = existingCrmOrders[0];
        if (crmOrder.status !== 'completed') {
            await base44.asServiceRole.entities.CRMOrder.update(crmOrder.id, { status: 'completed' });
            return { updated: true };
        }
        return { unchanged: true };
    }

    await base44.asServiceRole.entities.CRMOrder.create({
        contact_id: contact.id,
        contact_name: contact.full_name || order.full_name || '',
        company_name: contact.company_name || '',
        order_type: order.service_type || '',
        service: order.package_name || order.service_type || '',
        value: Number(order.price || 0),
        status: 'completed',
        notes: order.notes || '',
        stripe_session_id: refKey,
    });
    return { created: true };
}

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const user = await base44.auth.me();
        if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
        if (user.role !== 'admin') {
            return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
        }

        // Pull all paid ServiceOrders. Keep this simple — page through if needed later.
        const paidOrders = await base44.asServiceRole.entities.ServiceOrder.filter({
            payment_status: 'paid',
        }, '-created_date', 1000);

        let created = 0;
        let updated = 0;
        let unchanged = 0;
        let skipped = 0;
        const errors = [];

        for (const order of paidOrders) {
            try {
                // Prefer Square ref (matches webhook/verify). If a stripe_session_id exists on the
                // ServiceOrder (rare here — ServiceOrder doesn't store one today), we'd use that;
                // otherwise stick with square:<id> which matches existing webhook tagging.
                const refKey = `square:${order.id}`;
                const res = await syncOne(base44, order, refKey);
                if (res.created) created++;
                else if (res.updated) updated++;
                else if (res.unchanged) unchanged++;
                else if (res.skipped) skipped++;
            } catch (e) {
                errors.push({ order_id: order.id, message: e.message });
            }
        }

        return Response.json({
            ok: true,
            scanned: paidOrders.length,
            created,
            updated,
            unchanged,
            skipped,
            errors,
        });
    } catch (error) {
        console.error('syncCrmOrderPaymentStatus error:', error.message);
        return Response.json({ error: error.message }, { status: 500 });
    }
});