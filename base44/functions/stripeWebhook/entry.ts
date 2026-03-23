import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';
import Stripe from 'npm:stripe@14.0.0';

Deno.serve(async (req) => {
    // Set up base44 with service token from request headers BEFORE any Stripe validation
    const base44 = createClientFromRequest(req);

    const apiKey = Deno.env.get("STRIPE_API_KEY");
    const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET");

    if (!apiKey || !webhookSecret) {
        console.error("Missing STRIPE_API_KEY or STRIPE_WEBHOOK_SECRET");
        return Response.json({ error: "Webhook not configured" }, { status: 500 });
    }

    const stripe = new Stripe(apiKey);

    // Read raw body for signature verification
    const body = await req.text();
    const signature = req.headers.get("stripe-signature");

    if (!signature) {
        return Response.json({ error: "Missing stripe-signature header" }, { status: 400 });
    }

    let event;
    try {
        // MUST use Async version in Deno (SubtleCrypto is async)
        event = await stripe.webhooks.constructEventAsync(body, signature, webhookSecret);
    } catch (err) {
        console.error("Webhook signature verification failed:", err.message);
        return Response.json({ error: "Invalid signature" }, { status: 400 });
    }

    console.log(`Received Stripe event: ${event.type} (${event.id})`);

    try {
        switch (event.type) {
            case "checkout.session.completed": {
                const session = event.data.object;
                console.log(`Checkout completed: ${session.id}, payment_status: ${session.payment_status}`);

                // Find and update the matching ServiceOrder
                const orders = await base44.asServiceRole.entities.ServiceOrder.filter({
                    stripe_session_id: session.id,
                });

                if (orders.length > 0) {
                    const order = orders[0];
                    const updateData = {};

                    if (session.payment_status === "paid") {
                        updateData.payment_status = "paid";
                    }

                    if (Object.keys(updateData).length > 0) {
                        await base44.asServiceRole.entities.ServiceOrder.update(order.id, updateData);
                        console.log(`Updated ServiceOrder ${order.id} to paid`);
                    }
                } else {
                    console.warn(`No ServiceOrder found for session ${session.id}`);
                }

                // Send confirmation email
                try {
                    const email = session.customer_email || session.metadata?.user_email;
                    const name = session.metadata?.customer_name || "Customer";
                    const serviceName = session.metadata?.service_name || "Service";

                    if (email) {
                        await base44.asServiceRole.integrations.Core.SendEmail({
                            to: email,
                            subject: `Payment Confirmed — ${serviceName}`,
                            body: `Hi ${name},\n\nThank you for your purchase of ${serviceName}! Your payment has been confirmed.\n\nWe'll be in touch shortly with next steps.\n\nBest,\nKodeBase Team`,
                        });
                        console.log(`Confirmation email sent to ${email}`);
                    }
                } catch (emailErr) {
                    console.error("Failed to send confirmation email:", emailErr.message);
                }

                break;
            }

            case "checkout.session.expired": {
                const session = event.data.object;
                console.log(`Checkout expired: ${session.id}`);

                // Mark order as expired/cancelled if needed
                const orders = await base44.asServiceRole.entities.ServiceOrder.filter({
                    stripe_session_id: session.id,
                });

                if (orders.length > 0 && orders[0].payment_status === "pending") {
                    // Leave as pending — user may retry
                    console.log(`ServiceOrder ${orders[0].id} session expired, keeping as pending`);
                }

                break;
            }

            case "charge.refunded": {
                const charge = event.data.object;
                console.log(`Charge refunded: ${charge.id}`);

                // Try to find order by payment intent -> session
                // Stripe doesn't directly link charge to session, so we log for manual handling
                console.log(`Refund received for charge ${charge.id}. Manual review may be needed.`);
                break;
            }

            default:
                console.log(`Unhandled event type: ${event.type}`);
        }
    } catch (err) {
        console.error(`Error processing ${event.type}:`, err.message);
        // Return 200 anyway to prevent Stripe from retrying
        return Response.json({ received: true, error: err.message }, { status: 200 });
    }

    return Response.json({ received: true });
});