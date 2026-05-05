import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Sync a paid ServiceOrder into the CRM (mirrors squareWebhook).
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
            source: 'square checkout',
            last_contact_date: new Date().toISOString(),
        });
    }

    const ref = `square:${order.id}`;
    const existingCrmOrders = await base44.asServiceRole.entities.CRMOrder.filter({
        stripe_session_id: ref,
    });

    if (existingCrmOrders && existingCrmOrders.length > 0) {
        await base44.asServiceRole.entities.CRMOrder.update(existingCrmOrders[0].id, {
            status: 'completed',
        });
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

// Verifies a Square order/payment server-side and, if completed, marks the
// matching ServiceOrder as paid. Used as a fallback for the Square webhook
// (e.g. $0 coupon-zeroed orders that don't fire payment.updated).
//
// Payload: { service_order_id: string, square_order_id: string }
// Response: { ok: true, payment_status: 'paid' | 'pending' | 'failed' }

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);

        const user = await base44.auth.me();
        if (!user) {
            return Response.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { service_order_id, square_order_id: square_order_id_input } = await req.json();
        if (!service_order_id) {
            return Response.json({ error: 'service_order_id is required' }, { status: 400 });
        }

        const accessToken = Deno.env.get('SQUARE_ACCESS_TOKEN');
        const environment = (Deno.env.get('SQUARE_ENVIRONMENT') || 'sandbox').toLowerCase();
        if (!accessToken) {
            return Response.json({ error: 'Square not configured' }, { status: 500 });
        }
        const apiBase = environment === 'production'
            ? 'https://connect.squareup.com'
            : 'https://connect.squareupsandbox.com';

        // Look up our ServiceOrder (service role — RLS may block direct read).
        const orders = await base44.asServiceRole.entities.ServiceOrder.filter({ id: service_order_id });
        const order = orders[0];
        if (!order) {
            return Response.json({ error: 'Order not found' }, { status: 404 });
        }

        // Buyer email must match unless admin.
        const buyerEmail = (order.email || '').toLowerCase();
        const userEmail = (user.email || '').toLowerCase();
        if (user.role !== 'admin' && buyerEmail !== userEmail) {
            return Response.json({ error: 'Forbidden' }, { status: 403 });
        }

        // Already paid — nothing to do.
        if (order.payment_status === 'paid') {
            return Response.json({ ok: true, payment_status: 'paid' });
        }

        // Resolve the Square order id: prefer the one passed in, else fall back to
        // the one we stored on the ServiceOrder at checkout creation time.
        const square_order_id = square_order_id_input || order.square_order_id;
        if (!square_order_id) {
            return Response.json({ ok: true, payment_status: order.payment_status || 'pending' });
        }

        // Ask Square about the order. If state === COMPLETED, we trust it.
        const orderRes = await fetch(`${apiBase}/v2/orders/${square_order_id}`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Square-Version': '2024-09-19',
            },
        });
        const orderJson = await orderRes.json();
        if (!orderRes.ok) {
            console.error('Square order lookup failed:', JSON.stringify(orderJson));
            return Response.json({ error: 'Could not verify with Square' }, { status: 502 });
        }

        const sqOrder = orderJson.order || {};
        const sqState = sqOrder.state; // OPEN | COMPLETED | CANCELED
        const totalDue = Number(sqOrder.total_money?.amount ?? 0);
        const totalPaid = Number(sqOrder.net_amount_due_money?.amount ?? 0); // 0 = fully paid (or zero-priced)

        // Ensure the Square order belongs to this ServiceOrder (defense in depth).
        // We linked them at checkout via square_order_id OR square_payment_link_id.
        const storedOrderIdMatches = order.square_order_id && order.square_order_id === square_order_id;
        const linkIdMatches = order.square_payment_link_id && sqOrder.metadata?.payment_link_id === order.square_payment_link_id;

        // If our ServiceOrder has neither identifier stored (legacy/quick_pay path), trust
        // the redirect's square_order_id — the buyer can only have it because Square
        // sent them here after a real payment — and backfill it. Otherwise, require a match.
        const noLinkStored = !order.square_order_id && !order.square_payment_link_id;

        if (!storedOrderIdMatches && !linkIdMatches && !noLinkStored) {
            return Response.json({ error: 'Order/payment mismatch' }, { status: 403 });
        }

        if (!order.square_order_id) {
            try {
                await base44.asServiceRole.entities.ServiceOrder.update(order.id, { square_order_id });
            } catch (e) {
                console.warn('Failed to backfill square_order_id:', e.message);
            }
        }

        const isCompleted = sqState === 'COMPLETED' && totalPaid === 0;
        const isCanceled = sqState === 'CANCELED';

        if (!isCompleted && !isCanceled) {
            return Response.json({ ok: true, payment_status: 'pending' });
        }

        const updateData = {};
        if (isCompleted) {
            updateData.payment_status = 'paid';
            if (!order.square_order_id) updateData.square_order_id = square_order_id;
        } else if (isCanceled) {
            updateData.payment_status = 'failed';
        }

        await base44.asServiceRole.entities.ServiceOrder.update(order.id, updateData);

        // Sync to CRM on success (mirrors squareWebhook behavior for guest/edge cases).
        if (updateData.payment_status === 'paid' && order.email) {
            try {
                await syncOrderToCRM(base44, { ...order, ...updateData });
            } catch (crmErr) {
                console.error('CRM sync failed (non-blocking):', crmErr.message);
            }
        }

        // Send the same confirmation email the webhook would send (only on success).
        if (updateData.payment_status === 'paid' && order.email) {
            try {
                const serviceType = (order.service_type || '').toLowerCase();
                const isPromptPackage = serviceType.includes('prompt package') || serviceType === 'prompt_package';
                let cartMode;
                try { cartMode = JSON.parse(order.notes || '{}')?.mode; } catch (_e) { /* ignore */ }
                // Fallback: detect setup mode from package_name when metadata didn't carry it.
                if (!cartMode && /done-?for-?you setup/i.test(order.package_name || '')) {
                    cartMode = 'setup';
                }

                const isKodeSession = serviceType.includes('kode-session') || serviceType.includes('kode_session');
                const bookingUrl = 'https://calendar.app.google/oa5ENxHPEzRkwpuQ6';
                const amount = Number(order.price || 0).toFixed(2);

                let subject = `Payment Confirmed — ${order.package_name || order.service_type}`;
                let body = `Hi ${order.full_name || 'there'},\n\nThank you for your purchase of ${order.package_name || order.service_type}!\n\nOrder details:\n- Service: ${order.package_name || order.service_type}\n- Amount: $${amount}\n- Order ID: ${order.id}\n\nWe'll be in touch shortly with next steps.\n\nBest,\nWill Kode\nKodeBase`;

                if (isKodeSession) {
                    subject = `Kode Session Confirmed — Book Your Time Slot`;
                    body = `Hi ${order.full_name || 'there'},\n\nThank you for booking a ${order.package_name || 'Kode Session'}! Your payment has been confirmed.\n\nOrder details:\n- Service: ${order.package_name || order.service_type}\n- Amount: $${amount}\n- Order ID: ${order.id}\n\n📅 BOOK YOUR SESSION TIME:\n${bookingUrl}\n\nClick the link above to pick a time that works for you. You'll get a calendar invite with the meeting link as soon as you book.\n\nBefore the call:\n- Have your app URL ready\n- Know your top goals for the session\n- Be ready to share your screen\n\nQuestions? Reply to this email.\n\nBest,\nWill Kode\nKodeBase`;
                } else if (isPromptPackage) {
                    if (cartMode === 'setup') {
                        subject = `Done-For-You Setup Confirmed — ${order.package_name || 'Prompt Package'}`;
                        body = `Hi ${order.full_name || 'there'},\n\nThank you for your purchase of ${order.package_name || 'your Prompt Package'} with done-for-you setup!\n\nI'll install your prompt package directly into your Base44 app and email you within 1–2 business days to coordinate access and any details I need.\n\nBest,\nWill Kode\nKodeBase`;
                    } else {
                        const downloadUrl = `https://kodebase.us/PaymentSuccess?order_id=${order.id}`;
                        subject = `Your Prompts Are Ready — ${order.package_name || 'Prompt Package'}`;
                        body = `Hi ${order.full_name || 'there'},\n\nThank you for your purchase of ${order.package_name || 'your Prompt Package'}! Your payment has been confirmed.\n\nDownload your prompts (PDF) here:\n${downloadUrl}\n\nYou can re-download anytime using the link above. Sign in with the email you used for checkout.\n\nNeed help installing? Reply to this email and I'll get you sorted.\n\nBest,\nWill Kode\nKodeBase`;
                    }
                }

                await base44.asServiceRole.integrations.Core.SendEmail({
                    to: order.email,
                    subject,
                    body,
                });
            } catch (emailErr) {
                console.error('verifySquareOrder confirmation email failed:', emailErr.message);
            }
        }

        return Response.json({ ok: true, payment_status: updateData.payment_status });
    } catch (error) {
        console.error('verifySquareOrder error:', error.message);
        return Response.json({ error: error.message }, { status: 500 });
    }
});