import { base44 } from "@/api/base44Client";
import { PAYMENT_PROVIDER } from "@/lib/paymentConfig";
import { redirectToStripeCheckout } from "@/components/services/useStripeCheckout";
import { trackEvent } from "@/components/GoogleAnalytics";

/**
 * Routes checkout to the currently configured payment provider
 * (see lib/paymentConfig.js). Stripe code path is preserved intact.
 */
export async function redirectToCheckout(params) {
  // Fire GA4 begin_checkout key event before redirecting to the payment page.
  try {
    const value = (params?.amount_cents || 0) / 100;
    trackEvent('begin_checkout', {
      currency: 'USD',
      value,
      items: [{
        item_name: params?.service_name || params?.metadata?.service_type || 'Service',
        quantity: 1,
        price: value,
      }],
    });
  } catch (_e) { /* non-blocking */ }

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