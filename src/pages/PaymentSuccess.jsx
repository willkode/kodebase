import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { trackEvent } from '@/components/GoogleAnalytics';
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Home, Loader2, AlertCircle, Shield } from "lucide-react";
import { base44 } from "@/api/base44Client";
import PromptPackageDownload from "@/components/PromptPackageDownload";
import { getStoredAffiliateRef, clearAffiliateRef } from "@/lib/affiliateTracking";
import NoIndex from "@/components/seo/NoIndex";

export default function PaymentSuccess() {
  const [sessionId, setSessionId] = useState(null);
  const [verifying, setVerifying] = useState(true);
  const [paymentData, setPaymentData] = useState(null);
  const [error, setError] = useState(false);
  const [promptOrder, setPromptOrder] = useState(null); // { id, isSetup } if this is a prompt package order

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sid = params.get('session_id');
    const orderId = params.get('order_id');
    const squareOrderId = params.get('orderId') || params.get('transactionId');
    setSessionId(sid);

    // Look up a prompt-package ServiceOrder if order_id is in URL.
    // This is independent of the existing Stripe verifyPayment flow.
    if (orderId) {
      const loadOrder = () => base44.entities.ServiceOrder.filter({ id: orderId })
        .then((rows) => {
          const ord = rows?.[0];
          if (!ord) return;

          // GA4: purchase event for Square orders (Stripe uses session_id branch below).
          // Only fire on a confirmed paid order, and only once per page load.
          try {
            if (ord.payment_status === 'paid' && !window.__ga_square_purchase_fired) {
              window.__ga_square_purchase_fired = true;
              const value = Number(ord.price || 0);
              trackEvent('purchase', {
                transaction_id: ord.id,
                value,
                currency: 'USD',
                items: [{
                  item_name: ord.package_name || ord.service_type || 'Service',
                  item_category: ord.service_type || 'service',
                  quantity: 1,
                  price: value,
                }],
              });
              if (ord.email) {
                base44.functions.invoke('markCartCompleted', { email: ord.email })
                  .catch(() => { /* non-blocking */ });
              }
            }
          } catch (_e) { /* non-blocking */ }

          const serviceType = (ord.service_type || '').toLowerCase();
          const isPromptPackage = serviceType.includes('prompt package') || serviceType === 'prompt_package';
          if (!isPromptPackage) return;
          let mode;
          try { mode = JSON.parse(ord.notes || '{}')?.mode; } catch (_e) { /* ignore */ }
          // Fallback for older orders missing mode metadata.
          if (!mode && /done-?for-?you setup/i.test(ord.package_name || '')) mode = 'setup';
          setPromptOrder({ id: ord.id, isSetup: mode === 'setup' });
        })
        .catch(() => { /* silent — UI will simply not show download panel */ });

      // Always ask the server to verify with Square so payment_status flips to
      // 'paid' before we run GA4 purchase tracking. Square's redirect doesn't
      // always include orderId/transactionId, so we fall back to the
      // square_order_id we stored on the ServiceOrder at checkout creation.
      // verifySquareOrder requires auth — guests fall through and we retry the
      // load once to give the webhook time to flip payment_status.
      base44.functions.invoke('verifySquareOrder', {
        service_order_id: orderId,
        ...(squareOrderId ? { square_order_id: squareOrderId } : {}),
      })
        .catch(() => { /* non-blocking — webhook may still flip it */ })
        .finally(() => {
          loadOrder();
          // Retry once after a short delay to catch the webhook flipping
          // payment_status to 'paid' (covers guest checkouts where verify
          // can't run because there's no authenticated user).
          setTimeout(() => { loadOrder(); }, 3500);
        });
    }

    if (sid) {
      base44.functions.invoke('verifyPayment', { session_id: sid })
        .then(res => {
          setPaymentData(res.data);
          setVerifying(false);
          if (res.data) {
            // Mark abandoned cart as recovered/completed (non-blocking)
            if (res.data.customer_email) {
              base44.functions.invoke('markCartCompleted', { email: res.data.customer_email })
                .catch(() => { /* non-blocking */ });
            }
            trackEvent('purchase', {
              transaction_id: sid,
              value: res.data.amount_total ? res.data.amount_total / 100 : 0,
              currency: 'USD',
              items: [{ item_name: res.data.service_name || 'Service', quantity: 1, price: res.data.amount_total ? res.data.amount_total / 100 : 0 }],
            });

            // Affiliate conversion tracking — non-blocking, idempotent.
            const ref = getStoredAffiliateRef();
            if (ref?.affiliate_code && ref?.visitor_id) {
              base44.functions.invoke('registerAffiliateConversion', {
                affiliate_code: ref.affiliate_code,
                visitor_id: ref.visitor_id,
                conversion_type: 'purchase',
                conversion_amount: res.data.amount_total ? res.data.amount_total / 100 : 0,
                order_id: sid,
                referred_customer_email: res.data.customer_email || '',
              })
                .then((r) => {
                  if (r?.data?.ok && !r.data.duplicate) {
                    clearAffiliateRef();
                  }
                })
                .catch(() => { /* non-blocking */ });
            }
          }
        })
        .catch(() => {
          setError(true);
          setVerifying(false);
        });
    } else {
      setVerifying(false);
    }
  }, []);

  return (
    <div className="bg-[#0a0e17] min-h-screen flex items-center justify-center p-6">
      <NoIndex />
      <div className="max-w-md w-full text-center">
        <div className="bg-[#1a2332] border border-green-500/30 rounded-2xl p-12">
          {verifying ? (
            <>
              <Loader2 className="w-10 h-10 text-gray-400 animate-spin mx-auto mb-6" />
              <h1 className="text-2xl font-bold text-white mb-3">Verifying Payment...</h1>
              <p className="text-gray-400">Please wait while we confirm your payment.</p>
            </>
          ) : error ? (
            <>
              <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="w-10 h-10 text-yellow-400" />
              </div>
              <h1 className="text-3xl font-bold text-white mb-3">Payment Received</h1>
              <p className="text-gray-400 mb-8">
                We couldn't verify your payment details right now, but don't worry — if you completed checkout, your payment was received. We'll be in touch shortly.
              </p>
            </>
          ) : (
            <>
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-400" />
              </div>
              <h1 className="text-3xl font-bold text-white mb-3">Payment Successful!</h1>
              <p className="text-gray-400 mb-4">
                Thank you for your purchase! We've received your payment and will be in touch shortly with next steps.
              </p>
              {paymentData?.amount_total && (
                <p className="text-green-400 text-lg font-semibold mb-2">
                  ${(paymentData.amount_total / 100).toFixed(2)} paid
                </p>
              )}
              {paymentData?.service_name && (
                <p className="text-gray-500 text-sm mb-6">
                  Service: {paymentData.service_name}
                </p>
              )}
            </>
          )}
          
          {sessionId && !verifying && (
            <p className="text-xs text-gray-600 mb-6">Reference: {sessionId.slice(0, 20)}...</p>
          )}

          {/* Prompt package download panel — shown when this is a prompt package order */}
          {promptOrder && !verifying && (
            <div className="mb-6">
              <PromptPackageDownload
                serviceOrderId={promptOrder.id}
                isSetup={promptOrder.isSetup}
              />
            </div>
          )}
          
          {!verifying && (
            <div className="space-y-3">
              {paymentData?.metadata?.service_type === 'rls_auditor_prompts' ? (
                <Link to="/rls-auditor?rls_paid=true">
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white">
                    <Shield className="w-4 h-4 mr-2" />
                    Back to RLS Auditor — Generate Prompts
                  </Button>
                </Link>
              ) : (
                <Link to="/">
                  <Button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white">
                    <Home className="w-4 h-4 mr-2" />
                    Back to Home
                  </Button>
                </Link>
              )}
              <Link to="/services">
                <Button variant="outline" className="w-full border-gray-700 text-gray-300 hover:bg-white/10 mt-2">
                  View All Services
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}