import { base44 } from "@/api/base44Client";

/**
 * Creates a Stripe checkout session and redirects the user.
 * @param {object} params
 * @param {string} params.service_name - Display name for the product
 * @param {number} params.amount_cents - Price in cents (e.g. 7500 = $75.00)
 * @param {string} [params.customer_email] - Customer email
 * @param {string} [params.customer_name] - Customer name
 * @param {object} [params.metadata] - Extra metadata for the session
 */
export async function redirectToStripeCheckout({ service_name, amount_cents, customer_email, customer_name, metadata }) {
  const res = await base44.functions.invoke('createCheckout', {
    service_name,
    amount_cents,
    customer_email,
    customer_name,
    metadata,
  });
  
  if (res.data?.url) {
    window.location.href = res.data.url;
  } else {
    throw new Error(res.data?.error || 'Failed to create checkout session');
  }
}