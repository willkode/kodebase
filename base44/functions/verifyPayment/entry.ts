import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

Deno.serve(async (req) => {
    const base44 = createClientFromRequest(req);
    
    try {
        // Auth is optional — guest checkouts don't have a session
        let user = null;
        try { user = await base44.auth.me(); } catch (e) {}

        const { session_id } = await req.json();
        if (!session_id) {
            return Response.json({ error: 'session_id is required' }, { status: 400 });
        }

        const apiKey = Deno.env.get("STRIPE_API_KEY");
        if (!apiKey) {
            return Response.json({ error: 'Stripe not configured' }, { status: 500 });
        }

        const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${session_id}?expand[]=customer_details`, {
            headers: { 'Authorization': `Bearer ${apiKey}` },
        });

        if (!response.ok) {
            const errText = await response.text();
            console.error('Stripe error:', errText);
            return Response.json({ error: 'Could not verify payment' }, { status: 502 });
        }

        const session = await response.json();

        if (session.payment_status === 'paid') {
            // Update ServiceOrder payment status
            try {
                const orders = await base44.asServiceRole.entities.ServiceOrder.filter({
                    stripe_session_id: session_id,
                });
                if (orders.length > 0) {
                    await base44.asServiceRole.entities.ServiceOrder.update(orders[0].id, {
                        payment_status: 'paid',
                    });
                }
            } catch (err) {
                console.error('ServiceOrder update failed:', err.message);
            }

            // Create CRM contact + order from Stripe session data
            try {
                const customerEmail = session.customer_details?.email || session.customer_email || session.metadata?.user_email || '';
                const customerName = session.customer_details?.name || session.metadata?.customer_name || '';
                const serviceName = session.metadata?.service_name || 'Service';
                const serviceType = session.metadata?.service_type || serviceName;
                const amountDollars = (session.amount_total || 0) / 100;

                if (customerEmail) {
                    // Find or create CRM contact
                    let contactId;
                    const existing = await base44.asServiceRole.entities.CRMContact.filter({ email: customerEmail });
                    if (existing.length > 0) {
                        contactId = existing[0].id;
                        if (existing[0].status !== 'client') {
                            await base44.asServiceRole.entities.CRMContact.update(contactId, { status: 'client' });
                        }
                    } else {
                        const nameParts = customerName.split(' ');
                        const newContact = await base44.asServiceRole.entities.CRMContact.create({
                            first_name: nameParts[0] || '',
                            last_name: nameParts.slice(1).join(' ') || '',
                            full_name: customerName,
                            email: customerEmail,
                            status: 'client',
                        });
                        contactId = newContact.id;
                    }

                    // Only create CRMOrder once per session
                    const existingCrmOrders = await base44.asServiceRole.entities.CRMOrder.filter({ stripe_session_id: session_id });
                    if (existingCrmOrders.length === 0) {
                        await base44.asServiceRole.entities.CRMOrder.create({
                            contact_id: contactId,
                            contact_name: customerName,
                            order_type: serviceType,
                            service: serviceName,
                            value: amountDollars,
                            status: 'completed',
                            stripe_session_id: session_id,
                        });

                        // Send order confirmation email (only on first verification — same idempotency as CRMOrder).
                        try {
                            const stype = (serviceType || '').toLowerCase();
                            const isKodeSession = stype.includes('kode-session') || stype.includes('kode_session');
                            const bookingUrl = 'https://calendar.app.google/oa5ENxHPEzRkwpuQ6';
                            const amount = amountDollars.toFixed(2);

                            let subject = `Payment Confirmed — ${serviceName}`;
                            let body = `Hi ${customerName || 'there'},\n\nThank you for your purchase of ${serviceName}!\n\nOrder details:\n- Service: ${serviceName}\n- Amount: $${amount}\n- Order ID: ${session_id}\n\nWe'll be in touch shortly with next steps.\n\nBest,\nWill Kode\nKodeBase`;

                            if (isKodeSession) {
                                subject = `Kode Session Confirmed — Book Your Time Slot`;
                                body = `Hi ${customerName || 'there'},\n\nThank you for booking a ${serviceName}! Your payment has been confirmed.\n\nOrder details:\n- Service: ${serviceName}\n- Amount: $${amount}\n- Order ID: ${session_id}\n\n📅 BOOK YOUR SESSION TIME:\n${bookingUrl}\n\nClick the link above to pick a time that works for you. You'll get a calendar invite with the meeting link as soon as you book.\n\nBefore the call:\n- Have your app URL ready\n- Know your top goals for the session\n- Be ready to share your screen\n\nQuestions? Reply to this email.\n\nBest,\nWill Kode\nKodeBase`;
                            }

                            await base44.asServiceRole.integrations.Core.SendEmail({
                                to: customerEmail,
                                subject,
                                body,
                            });
                        } catch (emailErr) {
                            console.error('verifyPayment confirmation email failed:', emailErr.message);
                        }
                    }
                }
            } catch (crmErr) {
                console.error('CRM creation failed (non-blocking):', crmErr.message);
            }
        }

        return Response.json({
            payment_status: session.payment_status,
            customer_email: session.customer_details?.email || session.customer_email,
            amount_total: session.amount_total,
            service_name: session.metadata?.service_name || 'Service',
            metadata: session.metadata || {},
        });
    } catch (error) {
        console.error('verifyPayment error:', error.message);
        return Response.json({ error: error.message }, { status: 500 });
    }
});