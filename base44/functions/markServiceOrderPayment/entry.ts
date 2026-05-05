import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only. Manual override to mark a ServiceOrder's payment_status.
// Mirrors the same CRM sync behavior as the Square webhook on flip-to-paid.
//
// Payload: { service_order_id: string, payment_status: 'paid' | 'failed' | 'pending' }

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
            source: 'manual override',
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

        const { service_order_id, payment_status } = await req.json();
        if (!service_order_id) {
            return Response.json({ error: 'service_order_id is required' }, { status: 400 });
        }
        const allowed = ['paid', 'failed', 'pending'];
        if (!allowed.includes(payment_status)) {
            return Response.json({ error: 'Invalid payment_status' }, { status: 400 });
        }

        const orders = await base44.asServiceRole.entities.ServiceOrder.filter({ id: service_order_id });
        const order = orders[0];
        if (!order) return Response.json({ error: 'Order not found' }, { status: 404 });

        await base44.asServiceRole.entities.ServiceOrder.update(order.id, { payment_status });

        if (payment_status === 'paid') {
            try {
                await syncOrderToCRM(base44, { ...order, payment_status });
            } catch (e) {
                console.error('CRM sync failed (manual override):', e.message);
            }
        }

        return Response.json({ ok: true, payment_status });
    } catch (error) {
        console.error('markServiceOrderPayment error:', error.message);
        return Response.json({ error: error.message }, { status: 500 });
    }
});