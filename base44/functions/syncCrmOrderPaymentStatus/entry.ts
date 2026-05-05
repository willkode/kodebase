import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only. Re-verifies every pending ServiceOrder against Square and flips
// payment_status to 'paid' / 'failed' based on Square's source of truth.
// On flip-to-paid it also creates/updates a matching CRMOrder (mirrors webhook).

async function syncOrderToCRM(base44, order) {
    const email = (order.email || '').toLowerCase();
    if (!email) return;

    let contact;
    const existingContacts = await base44.asServiceRole.entities.CRMContact.filter({ email });
    if (existingContacts && existingContacts.length > 0) {
        contact = existingContacts[0];
        try {
            await base44.asServiceRole.entities.CRMContact.update(contact.id, {
                last_contact_date: new Date().toISOString(),
                ...(contact.status === 'prospect' ? { status: 'client' } : {}),
            });
        } catch (_e) { /* non-blocking */ }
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

    const ref = `square:${order.id}`;
    const existingCrmOrders = await base44.asServiceRole.entities.CRMOrder.filter({
        stripe_session_id: ref,
    });

    if (existingCrmOrders && existingCrmOrders.length > 0) {
        if (existingCrmOrders[0].status !== 'completed') {
            await base44.asServiceRole.entities.CRMOrder.update(existingCrmOrders[0].id, {
                status: 'completed',
            });
        }
        return;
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
        stripe_session_id: ref,
    });
}

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const user = await base44.auth.me();
        if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
        if (user.role !== 'admin') {
            return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
        }

        const accessToken = Deno.env.get('SQUARE_ACCESS_TOKEN');
        const environment = (Deno.env.get('SQUARE_ENVIRONMENT') || 'sandbox').toLowerCase();
        if (!accessToken) {
            return Response.json({ error: 'Square not configured' }, { status: 500 });
        }
        const apiBase = environment === 'production'
            ? 'https://connect.squareup.com'
            : 'https://connect.squareupsandbox.com';

        // Pull pending ServiceOrders that have a Square id we can verify against.
        const pendingOrders = await base44.asServiceRole.entities.ServiceOrder.filter({
            payment_status: 'pending',
        }, '-created_date', 1000);

        let scanned = 0;
        let markedPaid = 0;
        let markedFailed = 0;
        let stillPending = 0;
        let skippedNoSquareId = 0;
        const errors = [];

        for (const order of pendingOrders) {
            scanned++;
            const squareOrderId = order.square_order_id;
            if (!squareOrderId) {
                skippedNoSquareId++;
                continue;
            }
            try {
                const res = await fetch(`${apiBase}/v2/orders/${squareOrderId}`, {
                    headers: {
                        'Authorization': `Bearer ${accessToken}`,
                        'Square-Version': '2024-09-19',
                    },
                });
                const json = await res.json();
                if (!res.ok) {
                    errors.push({ order_id: order.id, message: json?.errors?.[0]?.detail || 'Square lookup failed' });
                    continue;
                }
                const sqOrder = json.order || {};
                const sqState = sqOrder.state; // OPEN | COMPLETED | CANCELED
                const totalPaid = Number(sqOrder.net_amount_due_money?.amount ?? 0); // 0 = fully paid

                if (sqState === 'COMPLETED' && totalPaid === 0) {
                    await base44.asServiceRole.entities.ServiceOrder.update(order.id, {
                        payment_status: 'paid',
                    });
                    markedPaid++;
                    try {
                        await syncOrderToCRM(base44, { ...order, payment_status: 'paid' });
                    } catch (e) {
                        errors.push({ order_id: order.id, message: `CRM sync failed: ${e.message}` });
                    }
                } else if (sqState === 'CANCELED') {
                    await base44.asServiceRole.entities.ServiceOrder.update(order.id, {
                        payment_status: 'failed',
                    });
                    markedFailed++;
                } else {
                    stillPending++;
                }
            } catch (e) {
                errors.push({ order_id: order.id, message: e.message });
            }
        }

        return Response.json({
            ok: true,
            scanned,
            markedPaid,
            markedFailed,
            stillPending,
            skippedNoSquareId,
            errors,
        });
    } catch (error) {
        console.error('syncCrmOrderPaymentStatus error:', error.message);
        return Response.json({ error: error.message }, { status: 500 });
    }
});