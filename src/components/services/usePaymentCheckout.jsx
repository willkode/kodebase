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
    const itemName = params?.service_name || params?.metadata?.service_type || 'Service';
    const serviceType = params?.metadata?.service_type || '';
    const packageName = params?.metadata?.package || '';
    trackEvent('begin_checkout', {
      currency: 'USD',
      value,
      // Top-level params so they show up in the standard GA4 Events report
      item_name: itemName,
      service_type: serviceType,
      package: packageName,
      items: [{
        item_id: serviceType || itemName,
        item_name: itemName,
        item_category: serviceType || 'service',
        item_variant: packageName || undefined,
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