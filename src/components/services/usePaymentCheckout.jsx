import { base44 } from "@/api/base44Client";
import { PAYMENT_PROVIDER } from "@/lib/paymentConfig";
import { redirectToStripeCheckout } from "@/components/services/useStripeCheckout";

/**
 * Routes checkout to the currently configured payment provider
 * (see lib/paymentConfig.js). Stripe code path is preserved intact.
 */
export async function redirectToCheckout(params) {
  if (PAYMENT_PROVIDER === 'square') {
    const res = await base44.functions.invoke('createSquareCheckout', params);
    if (res.data?.url) {
      window.location.href = res.data.url;
      return;
    }
    throw new Error(res.data?.error || 'Failed to create Square checkout');
  }

  // Default / fallback: Stripe (untouched)
  return redirectToStripeCheckout(params);
}