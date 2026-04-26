import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        let user = null;
        try { user = await base44.auth.me(); } catch (_e) { /* guest */ }

        const { service_name, amount_cents, customer_email, customer_name, metadata } = await req.json();

        if (!service_name || !amount_cents) {
            return Response.json({ error: 'service_name and amount_cents are required' }, { status: 400 });
        }
        if (!customer_email) {
            return Response.json({ error: 'customer_email is required' }, { status: 400 });
        }

        const accessToken = Deno.env.get("SQUARE_ACCESS_TOKEN");
        const locationId = Deno.env.get("SQUARE_LOCATION_ID");
        const environment = (Deno.env.get("SQUARE_ENVIRONMENT") || 'sandbox').toLowerCase();

        if (!accessToken || !locationId) {
            return Response.json({ error: 'Square not configured' }, { status: 500 });
        }

        const apiBase = environment === 'production'
            ? 'https://connect.squareup.com'
            : 'https://connect.squareupsandbox.com';

        const origin = req.headers.get('origin')
            || req.headers.get('referer')?.replace(/\/[^/]*$/, '')
            || 'https://kodebase.us';

        const idempotencyKey = crypto.randomUUID();

        // Create the ServiceOrder FIRST so we can pass its id back as a redirect param.
        // This lets the success page find the order to render prompt-package downloads.
        let serviceOrderId = '';
        try {
            const created = await base44.asServiceRole.entities.ServiceOrder.create({
                service_type: metadata?.service_type || service_name,
                package_name: service_name,
                full_name: customer_name || user?.full_name || '',
                email: customer_email || user?.email || '',
                price: amount_cents / 100,
                payment_status: 'pending',
                fulfillment_status: 'pending',
                notes: metadata ? JSON.stringify(metadata) : '',
            });
            serviceOrderId = created?.id || '';
        } catch (orderErr) {
            console.error('Failed to pre-create ServiceOrder (non-blocking):', orderErr.message);
        }

        const redirectUrl = serviceOrderId
            ? `${origin}/PaymentSuccess?provider=square&order_id=${serviceOrderId}`
            : `${origin}/PaymentSuccess?provider=square`;

        const body = {
            idempotency_key: idempotencyKey,
            quick_pay: {
                name: service_name,
                price_money: {
                    amount: amount_cents,
                    currency: 'USD',
                },
                location_id: locationId,
            },
            checkout_options: {
                redirect_url: redirectUrl,
                ask_for_shipping_address: false,
            },
            pre_populated_data: {
                buyer_email: customer_email || user?.email || '',
            },
        };

        const res = await fetch(`${apiBase}/v2/online-checkout/payment-links`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json',
                'Square-Version': '2024-09-19',
            },
            body: JSON.stringify(body),
        });

        const data = await res.json();

        if (!res.ok) {
            console.error('Square API error status:', res.status, 'body:', JSON.stringify(data));
            const firstErr = data?.errors?.[0];
            const userMessage = firstErr?.detail || 'Payment service error. Please try again.';
            return Response.json({ error: userMessage }, { status: 502 });
        }

        const paymentLink = data.payment_link;
        if (!paymentLink?.url) {
            console.error('Square returned no payment link url:', JSON.stringify(data));
            return Response.json({ error: 'No checkout URL returned' }, { status: 502 });
        }

        // Update the pre-created ServiceOrder with Square payment link details (for webhook matching).
        if (serviceOrderId) {
            try {
                await base44.asServiceRole.entities.ServiceOrder.update(serviceOrderId, {
                    square_payment_link_id: paymentLink.id || '',
                    square_order_id: paymentLink.order_id || '',
                });
            } catch (updateErr) {
                console.error('Failed to update ServiceOrder with Square ids (non-blocking):', updateErr.message);
            }
        }

        return Response.json({ url: paymentLink.url, payment_link_id: paymentLink.id, service_order_id: serviceOrderId });
    } catch (error) {
        console.error('createSquareCheckout error:', error.message);
        return Response.json({ error: error.message }, { status: 500 });
    }
});