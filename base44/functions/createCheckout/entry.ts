import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        let user = null;
        try {
            user = await base44.auth.me();
        } catch (e) {
            // Guest checkout — no auth required
        }

        const { service_name, amount_cents, customer_email, customer_name, metadata } = await req.json();

        if (!service_name || !amount_cents) {
            return Response.json({ error: 'service_name and amount_cents are required' }, { status: 400 });
        }

        if (!customer_email) {
            return Response.json({ error: 'customer_email is required' }, { status: 400 });
        }

        const apiKey = Deno.env.get("STRIPE_API_KEY");
        if (!apiKey) {
            return Response.json({ error: 'Stripe API key not configured' }, { status: 500 });
        }

        const origin = req.headers.get('origin') || req.headers.get('referer')?.replace(/\/[^/]*$/, '') || 'https://kodebase.us';

        const params = new URLSearchParams({
            'customer_email': customer_email || user?.email || '',
            'line_items[0][price_data][currency]': 'usd',
            'line_items[0][price_data][product_data][name]': service_name,
            'line_items[0][price_data][unit_amount]': amount_cents.toString(),
            'line_items[0][quantity]': '1',
            'mode': 'payment',
            'success_url': `${origin}/PaymentSuccess?session_id={CHECKOUT_SESSION_ID}`,
            'cancel_url': `${origin}/PaymentCancelled`,
            'allow_promotion_codes': 'true',
            'metadata[user_id]': user?.id || '',
            'metadata[user_email]': user?.email || customer_email || '',
            'metadata[customer_name]': customer_name || user?.full_name || '',
            'metadata[service_name]': service_name,
        });

        if (user?.id) {
            params.set('client_reference_id', user.id);
        }

        // Add additional metadata
        if (metadata) {
            Object.entries(metadata).forEach(([key, value]) => {
                params.append(`metadata[${key}]`, String(value));
            });
        }

        const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: params.toString(),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Stripe API error:', errorText);
            return Response.json({ error: 'Payment service error. Please try again.' }, { status: 502 });
        }

        const session = await response.json();

        // Create a ServiceOrder record to track this payment
        try {
            await base44.asServiceRole.entities.ServiceOrder.create({
                service_type: metadata?.service_type || service_name,
                package_name: service_name,
                full_name: customer_name || user?.full_name || '',
                email: customer_email || user?.email || '',
                price: amount_cents / 100,
                stripe_session_id: session.id,
                payment_status: 'pending',
                fulfillment_status: 'pending',
                notes: metadata ? JSON.stringify(metadata) : '',
            });
        } catch (orderErr) {
            console.error('Failed to create ServiceOrder (non-blocking):', orderErr.message);
        }

        return Response.json({ url: session.url });
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});