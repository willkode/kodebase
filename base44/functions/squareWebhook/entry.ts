import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

// Sync a paid ServiceOrder into the CRM:
// - Find or create a CRMContact by email
// - If a pending CRMOrder for this ServiceOrder.id already exists, mark it completed
// - Otherwise, create a new completed CRMOrder
async function syncOrderToCRM(base44, order) {
    const email = (order.email || '').toLowerCase();
    if (!email) return;

    // 1. Find or create CRMContact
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

    // 2. Find existing CRMOrder for this ServiceOrder (we tag via stripe_session_id field as the ref)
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

    // 3. Create a new completed CRMOrder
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

// Verify Square webhook signature (HMAC-SHA256 over notificationUrl + rawBody, base64).
async function verifySignature(signatureKey, notificationUrl, rawBody, signatureHeader) {
    if (!signatureHeader) return false;
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
        'raw',
        enc.encode(signatureKey),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign'],
    );
    const data = enc.encode(notificationUrl + rawBody);
    const sigBuf = await crypto.subtle.sign('HMAC', key, data);
    const bytes = new Uint8Array(sigBuf);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    const expected = btoa(bin);
    return expected === signatureHeader;
}

Deno.serve(async (req) => {
    const base44 = createClientFromRequest(req);

    const signatureKey = Deno.env.get("SQUARE_WEBHOOK_SIGNATURE_KEY");
    const accessToken = Deno.env.get("SQUARE_ACCESS_TOKEN");
    const environment = (Deno.env.get("SQUARE_ENVIRONMENT") || 'sandbox').toLowerCase();

    if (!signatureKey) {
        console.error("Missing SQUARE_WEBHOOK_SIGNATURE_KEY");
        return Response.json({ error: "Webhook not configured" }, { status: 500 });
    }

    const rawBody = await req.text();
    const signature = req.headers.get('x-square-hmacsha256-signature');

    // Square signs using the full notification URL used when registering the webhook.
    const notificationUrl = req.url;

    const valid = await verifySignature(signatureKey, notificationUrl, rawBody, signature);
    if (!valid) {
        console.error('Square signature verification failed');
        return Response.json({ error: 'Invalid signature' }, { status: 400 });
    }

    let event;
    try {
        event = JSON.parse(rawBody);
    } catch (_e) {
        return Response.json({ error: 'Invalid JSON' }, { status: 400 });
    }

    console.log(`Square event received: ${event.type} (${event.event_id})`);

    try {
        // Pro subscription lifecycle — flip UserCredits.plan based on Square subscription state.
        if (event.type === 'subscription.created' || event.type === 'subscription.updated') {
            const sub = event?.data?.object?.subscription;
            if (!sub) return Response.json({ received: true });

            const buyerEmail = (sub.buyer_email || '').toLowerCase();
            if (!buyerEmail) {
                console.warn('Subscription event with no buyer_email; skipping.');
                return Response.json({ received: true });
            }

            const status = sub.status; // ACTIVE | CANCELED | DEACTIVATED | PAUSED | PENDING
            const subscriptionId = sub.id;
            const chargedThroughDate = sub.charged_through_date; // ISO date

            // Find or create the UserCredits record by email.
            let records = await base44.asServiceRole.entities.UserCredits.filter({ user_email: buyerEmail });
            let record = records?.[0];
            if (!record) {
                record = await base44.asServiceRole.entities.UserCredits.create({
                    user_email: buyerEmail,
                    plan: 'free',
                    balance: 50,
                    monthly_allotment: 50,
                    last_reset_date: new Date().toISOString(),
                    lifetime_used: 0,
                    subscription_status: 'none',
                });
            }

            const updates = { stripe_subscription_id: subscriptionId };

            if (status === 'ACTIVE' || status === 'PENDING') {
                updates.plan = 'pro';
                updates.subscription_status = 'active';
                updates.subscription_ends_at = null;
            } else if (status === 'CANCELED') {
                // User cancelled — keep Pro until end of billing period.
                updates.subscription_status = 'cancelled';
                if (chargedThroughDate) {
                    updates.subscription_ends_at = new Date(chargedThroughDate).toISOString();
                }
            } else if (status === 'DEACTIVATED') {
                // Fully ended — drop to free.
                updates.plan = 'free';
                updates.subscription_status = 'ended';
            } else if (status === 'PAUSED') {
                updates.subscription_status = 'past_due';
            }

            await base44.asServiceRole.entities.UserCredits.update(record.id, updates);
            console.log(`UserCredits ${buyerEmail} updated: ${JSON.stringify(updates)}`);

            // Log a transaction for the audit trail.
            try {
                await base44.asServiceRole.entities.CreditTransaction.create({
                    user_email: buyerEmail,
                    tool: 'system',
                    action: `subscription_${status.toLowerCase()}`,
                    credits: 0,
                    balance_after: record.balance,
                    type: 'subscription_grant',
                    notes: `Square subscription ${subscriptionId} -> ${status}`,
                });
            } catch (txErr) {
                console.error('CreditTransaction log failed (non-blocking):', txErr.message);
            }

            return Response.json({ received: true });
        }

        // Invoice payment events — useful for renewal confirmation, but state is already
        // handled by subscription.updated. Just log.
        if (event.type === 'invoice.payment_made' || event.type === 'invoice.published') {
            console.log(`Square invoice event ${event.type} acknowledged.`);
            return Response.json({ received: true });
        }

        if (event.type === 'payment.updated' || event.type === 'payment.created') {
            const payment = event?.data?.object?.payment;
            if (!payment) {
                return Response.json({ received: true });
            }

            const status = payment.status; // APPROVED | COMPLETED | CANCELED | FAILED
            const orderId = payment.order_id;

            if (!orderId) {
                console.warn('Square payment had no order_id; skipping.');
                return Response.json({ received: true });
            }

            // Check for LIFETIME Pro purchase via order metadata.
            // We look up the order to read kb_purpose=pro_lifetime; if matched and payment is paid,
            // we flip the buyer's UserCredits to permanent Pro.
            if (status === 'COMPLETED' || status === 'APPROVED') {
                try {
                    const apiBase = environment === 'production'
                        ? 'https://connect.squareup.com'
                        : 'https://connect.squareupsandbox.com';
                    const orderRes = await fetch(`${apiBase}/v2/orders/${orderId}`, {
                        headers: {
                            'Authorization': `Bearer ${accessToken}`,
                            'Square-Version': '2024-12-18',
                        },
                    });
                    const orderJson = await orderRes.json();
                    const sqOrder = orderJson?.order;
                    const purpose = sqOrder?.metadata?.kb_purpose;

                    if (purpose === 'pro_lifetime') {
                        const buyerEmail = (
                            sqOrder?.metadata?.kb_user_email
                            || payment?.buyer_email_address
                            || ''
                        ).toLowerCase();

                        if (!buyerEmail) {
                            console.warn('Lifetime payment with no email; skipping grant.');
                        } else {
                            let records = await base44.asServiceRole.entities.UserCredits.filter({ user_email: buyerEmail });
                            let record = records?.[0];
                            if (!record) {
                                record = await base44.asServiceRole.entities.UserCredits.create({
                                    user_email: buyerEmail,
                                    plan: 'free',
                                    balance: 50,
                                    monthly_allotment: 50,
                                    last_reset_date: new Date().toISOString(),
                                    lifetime_used: 0,
                                    subscription_status: 'none',
                                });
                            }

                            await base44.asServiceRole.entities.UserCredits.update(record.id, {
                                plan: 'pro',
                                lifetime: true,
                                lifetime_purchased_at: new Date().toISOString(),
                                lifetime_square_order_id: orderId,
                                subscription_status: 'lifetime',
                                subscription_ends_at: null,
                            });
                            console.log(`Lifetime Pro granted to ${buyerEmail} (order ${orderId})`);

                            try {
                                await base44.asServiceRole.entities.CreditTransaction.create({
                                    user_email: buyerEmail,
                                    tool: 'system',
                                    action: 'lifetime_purchase',
                                    credits: 0,
                                    balance_after: record.balance,
                                    type: 'subscription_grant',
                                    notes: `Lifetime Pro membership purchased. Square order ${orderId}.`,
                                });
                            } catch (txErr) {
                                console.error('CreditTransaction log failed (non-blocking):', txErr.message);
                            }

                            // Send confirmation email
                            try {
                                await base44.asServiceRole.integrations.Core.SendEmail({
                                    to: buyerEmail,
                                    subject: 'Welcome to KodeBase Pro — Lifetime Access Confirmed',
                                    body: `Hi there,\n\nThank you for purchasing the KodeBase Pro Lifetime Membership!\n\nYour Pro access is now active and will never expire — every tool, no caps, every future tool included, forever.\n\nIf you signed up at KodeBase with the same email (${buyerEmail}), you're all set. If you used a different email, sign in to KodeBase and use the "Claim Pro" form on /pro-membership to link your purchase.\n\nWelcome to Pro.\n\nWill Kode\nKodeBase`,
                                });
                            } catch (emailErr) {
                                console.error('Lifetime email failed (non-blocking):', emailErr.message);
                            }

                            // Don't return — let the rest of the handler still process the ServiceOrder match below
                            // in case this same payment is also tracked there. (It won't be for lifetime — no ServiceOrder
                            // is created for lifetime — but staying safe.)
                        }
                    }
                } catch (lifetimeErr) {
                    console.error('Lifetime grant lookup failed (non-blocking):', lifetimeErr.message);
                }
            }

            // Find matching ServiceOrder by square_order_id
            let orders = await base44.asServiceRole.entities.ServiceOrder.filter({
                square_order_id: orderId,
            });

            // Fallback: look up order -> payment_link if we only stored the payment_link_id
            if (orders.length === 0) {
                try {
                    const apiBase = environment === 'production'
                        ? 'https://connect.squareup.com'
                        : 'https://connect.squareupsandbox.com';
                    const orderRes = await fetch(`${apiBase}/v2/orders/${orderId}`, {
                        headers: {
                            'Authorization': `Bearer ${accessToken}`,
                            'Square-Version': '2024-09-19',
                        },
                    });
                    const orderJson = await orderRes.json();
                    const linkId = orderJson?.order?.metadata?.payment_link_id;
                    if (linkId) {
                        orders = await base44.asServiceRole.entities.ServiceOrder.filter({
                            square_payment_link_id: linkId,
                        });
                    }
                } catch (lookupErr) {
                    console.warn('Square order lookup failed:', lookupErr.message);
                }
            }

            if (orders.length === 0) {
                console.warn(`No ServiceOrder found for square order_id ${orderId}`);
                return Response.json({ received: true });
            }

            const order = orders[0];
            const updateData = {};

            if (status === 'COMPLETED' || status === 'APPROVED') {
                updateData.payment_status = 'paid';
                if (!order.square_order_id) updateData.square_order_id = orderId;
            } else if (status === 'CANCELED' || status === 'FAILED') {
                updateData.payment_status = 'failed';
            }

            if (Object.keys(updateData).length > 0) {
                await base44.asServiceRole.entities.ServiceOrder.update(order.id, updateData);
                console.log(`Updated ServiceOrder ${order.id} -> ${updateData.payment_status}`);

                // Sync to CRM on success: find/create contact + find/create CRMOrder, mark completed.
                if (updateData.payment_status === 'paid' && order.email) {
                    try {
                        await syncOrderToCRM(base44, order);
                    } catch (crmErr) {
                        console.error('CRM sync failed (non-blocking):', crmErr.message);
                    }
                }

                // Send confirmation email on success
                if (updateData.payment_status === 'paid' && order.email) {
                    try {
                        // Detect prompt-package orders (DIY vs setup) so we can send the right email.
                        const serviceType = (order.service_type || '').toLowerCase();
                        const isPromptPackage = serviceType.includes('prompt package') || serviceType === 'prompt_package';
                        let cartMode;
                        try { cartMode = JSON.parse(order.notes || '{}')?.mode; } catch (_e) { /* ignore */ }

                        let subject = `Payment Confirmed — ${order.package_name || order.service_type}`;
                        let body = `Hi ${order.full_name || 'there'},\n\nThank you for your purchase of ${order.package_name || order.service_type}! Your payment has been confirmed.\n\nWe'll be in touch shortly with next steps.\n\nBest,\nKodeBase Team`;

                        if (isPromptPackage) {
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
                        console.error('Failed to send confirmation email:', emailErr.message);
                    }
                }
            }
        } else {
            console.log(`Unhandled Square event type: ${event.type}`);
        }
    } catch (err) {
        console.error(`Error processing Square ${event.type}:`, err.message);
        return Response.json({ received: true, error: err.message }, { status: 200 });
    }

    return Response.json({ received: true });
});