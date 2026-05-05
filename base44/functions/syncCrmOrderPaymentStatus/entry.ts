import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only. Re-verifies every pending ServiceOrder against Square and flips
// payment_status to 'paid' / 'failed' based on Square's source of truth.
//
// Strategy:
// 1. If the ServiceOrder has square_order_id stored → look it up directly.
// 2. Else, search Square's Payments API by buyer_email_address to find a
//    COMPLETED payment matching the amount + date window, then use the
//    payment's order_id to verify the order state.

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

// Look up a Square order directly by id.
async function lookupSquareOrder(apiBase, accessToken, squareOrderId) {
    const res = await fetch(`${apiBase}/v2/orders/${squareOrderId}`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Square-Version': '2024-09-19',
        },
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json?.errors?.[0]?.detail || 'Square lookup failed');
    return json.order || null;
}

// Fetch all COMPLETED payments from Square in a date window and index by buyer email.
// Returns Map<email_lowercase, Array<{ order_id, amount_cents, created_at, payment_status }>>
async function fetchPaymentsByEmail(apiBase, accessToken, startAt) {
    const allPayments = [];
    let cursor = null;

    // Paginate through all payments
    for (let page = 0; page < 10; page++) {
        let url = `${apiBase}/v2/payments?begin_time=${startAt}&limit=100&sort_order=DESC`;
        if (cursor) url += `&cursor=${cursor}`;

        const res = await fetch(url, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Square-Version': '2024-09-19',
            },
        });
        const json = await res.json();
        if (!res.ok) break;

        const payments = json.payments || [];
        allPayments.push(...payments);
        cursor = json.cursor;
        if (!cursor) break;
    }

    // Index by buyer email
    const byEmail = new Map();
    for (const p of allPayments) {
        if (!p.buyer_email_address) continue;
        const email = p.buyer_email_address.toLowerCase();
        if (!byEmail.has(email)) byEmail.set(email, []);
        byEmail.get(email).push({
            order_id: p.order_id,
            amount_cents: Number(p.amount_money?.amount ?? 0),
            created_at: p.created_at,
            payment_status: p.status, // COMPLETED, CANCELED, FAILED, etc.
        });
    }

    return byEmail;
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
        const locationId = Deno.env.get('SQUARE_LOCATION_ID');
        const environment = (Deno.env.get('SQUARE_ENVIRONMENT') || 'sandbox').toLowerCase();
        if (!accessToken) {
            return Response.json({ error: 'Square not configured' }, { status: 500 });
        }
        const apiBase = environment === 'production'
            ? 'https://connect.squareup.com'
            : 'https://connect.squareupsandbox.com';

        // Pull pending ServiceOrders.
        const pendingOrders = await base44.asServiceRole.entities.ServiceOrder.filter({
            payment_status: 'pending',
        }, '-created_date', 1000);

        if (pendingOrders.length === 0) {
            return Response.json({ ok: true, scanned: 0, markedPaid: 0, markedFailed: 0, stillPending: 0, matchedBySearch: 0, errors: [] });
        }

        // Find the earliest pending order date and fetch all payments from 3 days before that
        const earliestDate = pendingOrders.reduce((min, o) => {
            const d = new Date(o.created_date);
            return d < min ? d : min;
        }, new Date());
        const searchStart = new Date(earliestDate.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString();

        // Pre-fetch all Square payments indexed by email for efficient matching
        const paymentsByEmail = await fetchPaymentsByEmail(apiBase, accessToken, searchStart);
        console.log(`Fetched Square payments. Unique buyer emails: ${paymentsByEmail.size}`);

        let scanned = 0;
        let markedPaid = 0;
        let markedFailed = 0;
        let stillPending = 0;
        let matchedBySearch = 0;
        const errors = [];

        for (const order of pendingOrders) {
            scanned++;
            try {
                let squareOrderId = order.square_order_id;
                let sqOrder = null;

                if (squareOrderId) {
                    // Direct lookup by stored order id
                    sqOrder = await lookupSquareOrder(apiBase, accessToken, squareOrderId);
                } else {
                    // Fallback: match via Payments API by buyer email + amount
                    const orderEmail = (order.email || '').toLowerCase();
                    const orderAmountCents = Math.round(Number(order.price || 0) * 100);
                    const orderCreated = new Date(order.created_date);

                    if (orderEmail && paymentsByEmail.has(orderEmail)) {
                        const candidatePayments = paymentsByEmail.get(orderEmail);

                        // Find a COMPLETED payment that matches amount (within $0.01) and is within ±3 days
                        for (const cp of candidatePayments) {
                            const amountMatch = Math.abs(cp.amount_cents - orderAmountCents) <= 1;
                            const paymentDate = new Date(cp.created_at);
                            const daysDiff = Math.abs(paymentDate - orderCreated) / (1000 * 60 * 60 * 24);
                            const dateMatch = daysDiff <= 3;

                            if (amountMatch && dateMatch) {
                                matchedBySearch++;
                                console.log(`Matched ${orderEmail} → payment order ${cp.order_id} ($${orderAmountCents / 100}, payment_status=${cp.payment_status})`);

                                if (cp.payment_status === 'COMPLETED') {
                                    // Trust the payment status — mark as paid directly
                                    const updateData = { payment_status: 'paid' };
                                    if (cp.order_id) updateData.square_order_id = cp.order_id;
                                    await base44.asServiceRole.entities.ServiceOrder.update(order.id, updateData);
                                    markedPaid++;
                                    try {
                                        await syncOrderToCRM(base44, { ...order, ...updateData });
                                    } catch (e) {
                                        errors.push({ order_id: order.id, message: `CRM sync failed: ${e.message}` });
                                    }
                                } else if (cp.payment_status === 'CANCELED' || cp.payment_status === 'FAILED') {
                                    await base44.asServiceRole.entities.ServiceOrder.update(order.id, { payment_status: 'failed' });
                                    markedFailed++;
                                } else {
                                    stillPending++;
                                }
                                squareOrderId = '__handled__'; // flag so we skip below
                                break;
                            }
                        }
                    }
                }

                // Skip if already handled by payment-based match above
                if (squareOrderId === '__handled__') continue;

                if (!sqOrder) {
                    stillPending++;
                    continue;
                }

                const sqState = sqOrder.state; // OPEN | COMPLETED | CANCELED
                const totalPaid = Number(sqOrder.net_amount_due_money?.amount ?? 0);

                if (sqState === 'COMPLETED' && totalPaid === 0) {
                    const updateData = { payment_status: 'paid' };
                    if (squareOrderId && !order.square_order_id) {
                        updateData.square_order_id = squareOrderId;
                    }
                    await base44.asServiceRole.entities.ServiceOrder.update(order.id, updateData);
                    markedPaid++;
                    try {
                        await syncOrderToCRM(base44, { ...order, ...updateData });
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
                stillPending++;
            }
        }

        return Response.json({
            ok: true,
            scanned,
            markedPaid,
            markedFailed,
            stillPending,
            matchedBySearch,
            errors,
        });
    } catch (error) {
        console.error('syncCrmOrderPaymentStatus error:', error.message);
        return Response.json({ error: error.message }, { status: 500 });
    }
});