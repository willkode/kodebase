import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only. Re-verifies every pending ServiceOrder against Square and flips
// payment_status to 'paid' / 'failed' based on Square's source of truth.
// On flip-to-paid it also creates/updates a matching CRMOrder (mirrors webhook).
//
// Strategy:
// 1. If the ServiceOrder has square_order_id stored → look it up directly.
// 2. Else, search Square's Orders API for COMPLETED orders in a date window
//    around the ServiceOrder's created_date and match by buyer email.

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

// Search Square for completed orders matching this ServiceOrder by email + date window.
// Returns the matching Square order id if found, else null.
async function findSquareOrderByEmail(apiBase, accessToken, locationId, email, createdDate, expectedAmountCents) {
    const targetEmail = (email || '').toLowerCase();
    if (!targetEmail || !locationId) return null;

    // ±3 day window around the ServiceOrder creation
    const created = new Date(createdDate);
    const startAt = new Date(created.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString();
    const endAt = new Date(created.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString();

    const body = {
        location_ids: [locationId],
        query: {
            filter: {
                date_time_filter: { created_at: { start_at: startAt, end_at: endAt } },
                state_filter: { states: ['COMPLETED'] },
            },
            sort: { sort_field: 'CREATED_AT', sort_order: 'DESC' },
        },
        limit: 100,
    };

    const res = await fetch(`${apiBase}/v2/orders/search`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Square-Version': '2024-09-19',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json?.errors?.[0]?.detail || 'Square search failed');

    const orders = json.orders || [];
    for (const o of orders) {
        const totalDue = Number(o.net_amount_due_money?.amount ?? 0);
        if (totalDue !== 0) continue; // not fully paid

        // Match by email captured during checkout (we put it in the fulfillment)
        const fulfillmentEmail = (o.fulfillments || [])
            .map(f => f.shipment_details?.recipient?.email_address || f.pickup_details?.recipient?.email_address || '')
            .find(e => e && e.toLowerCase() === targetEmail);

        // Also match by amount as a sanity check (within $0.01)
        const orderAmount = Number(o.total_money?.amount ?? 0);
        const amountMatches = !expectedAmountCents || Math.abs(orderAmount - expectedAmountCents) <= 1;

        if (fulfillmentEmail && amountMatches) {
            return o.id;
        }
    }
    return null;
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
                    sqOrder = await lookupSquareOrder(apiBase, accessToken, squareOrderId);
                } else {
                    // Fallback: search Square by email + date window
                    const expectedCents = Math.round(Number(order.price || 0) * 100);
                    const foundId = await findSquareOrderByEmail(
                        apiBase, accessToken, locationId,
                        order.email, order.created_date, expectedCents
                    );
                    if (foundId) {
                        squareOrderId = foundId;
                        sqOrder = await lookupSquareOrder(apiBase, accessToken, squareOrderId);
                        matchedBySearch++;
                    }
                }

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