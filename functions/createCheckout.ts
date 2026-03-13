import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';
import Stripe from 'npm:stripe@14.0.0';

const stripe = new Stripe(Deno.env.get("STRIPE_API_KEY"));

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const user = await base44.auth.me();

        if (!user) {
            return Response.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { service_name, amount_cents, customer_email, customer_name, metadata } = await req.json();

        if (!service_name || !amount_cents) {
            return Response.json({ error: 'service_name and amount_cents are required' }, { status: 400 });
        }

        const origin = req.headers.get('origin') || req.headers.get('referer')?.replace(/\/[^/]*$/, '') || 'https://kodebase.us';

        const session = await stripe.checkout.sessions.create({
            customer_email: customer_email || user.email,
            client_reference_id: user.id,
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: service_name,
                        },
                        unit_amount: amount_cents,
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: `${origin}/PaymentSuccess?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/PaymentCancelled`,
            metadata: {
                user_id: user.id,
                user_email: user.email,
                customer_name: customer_name || user.full_name || '',
                service_name: service_name,
                ...(metadata || {}),
            },
        });

        return Response.json({ url: session.url });
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});