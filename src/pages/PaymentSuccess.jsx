import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { trackEvent } from '@/components/GoogleAnalytics';
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Home, Loader2, AlertCircle, Shield } from "lucide-react";
import { base44 } from "@/api/base44Client";

export default function PaymentSuccess() {
  const [sessionId, setSessionId] = useState(null);
  const [verifying, setVerifying] = useState(true);
  const [paymentData, setPaymentData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sid = params.get('session_id');
    setSessionId(sid);

    if (sid) {
      base44.functions.invoke('verifyPayment', { session_id: sid })
        .then(res => {
          setPaymentData(res.data);
          setVerifying(false);
          if (res.data) {
            trackEvent('purchase', {
              transaction_id: sid,
              value: res.data.amount_total ? res.data.amount_total / 100 : 0,
              currency: 'USD',
              items: [{ item_name: res.data.service_name || 'Service', quantity: 1, price: res.data.amount_total ? res.data.amount_total / 100 : 0 }],
            });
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