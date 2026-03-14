import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const user = await base44.auth.me();

        if (!user) {
            return Response.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { session_id } = await req.json();

        if (!session_id) {
            return Response.json({ error: 'session_id is required' }, { status: 400 });
        }

        const apiKey = Deno.env.get("STRIPE_API_KEY");
        if (!apiKey) {
            return Response.json({ error: 'Stripe not configured' }, { status: 500 });
        }

        // Retrieve session from Stripe
        const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${session_id}`, {
            headers: { 'Authorization': `Bearer ${apiKey}` },
        });

        if (!response.ok) {
            console.error('Stripe session retrieval failed:', await response.text());
            return Response.json({ error: 'Could not verify payment' }, { status: 502 });
        }

        const session = await response.json();

        // Update the corresponding ServiceOrder if payment is complete
        if (session.payment_status === 'paid') {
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
                console.error('Failed to update ServiceOrder (non-blocking):', err.message);
            }
        }

        return Response.json({
            payment_status: session.payment_status,
            customer_email: session.customer_email,
            amount_total: session.amount_total,
            service_name: session.metadata?.service_name || session.line_items?.[0]?.description || 'Service',
        });
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});