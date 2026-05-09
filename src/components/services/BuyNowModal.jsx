import React, { useState, useEffect } from "react";
import { X, Loader2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { base44 } from "@/api/base44Client";
import { trackEvent } from "@/components/GoogleAnalytics";

/**
 * BuyNowModal — single-step checkout modal that captures customer info
 * and sends them straight to the secure payment page.
 *
 * Props:
 *   open          : boolean
 *   onClose       : () => void
 *   service       : string (e.g. "er-service") — used for metadata
 *   packageType   : string (e.g. "audit-fix") — used for metadata
 *   title         : string — service name shown on the modal & sent to checkout
 *   price         : number (USD)
 *   notesLabel    : string (optional) — overrides the notes field placeholder
 */
export default function BuyNowModal({
  open,
  onClose,
  service,
  packageType,
  title,
  price,
  notesLabel,
}) {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    company: "",
    notes: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setError("");
    let cancelled = false;
    (async () => {
      try {
        const u = await base44.auth.me();
        if (cancelled) return;
        setUser(u);
        setForm((prev) => ({
          ...prev,
          full_name: prev.full_name || u?.full_name || "",
          email: prev.email || u?.email || "",
        }));
      } catch {
        if (!cancelled) setUser(null);
      } finally {
        if (!cancelled) setAuthChecked(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open]);

  // Track view_cart-equivalent event when the buy-now intake opens
  useEffect(() => {
    if (!open) return;
    try {
      trackEvent("begin_checkout_intent", {
        currency: "USD",
        value: price || 0,
        // Top-level params so they show up in the standard GA4 Events report
        item_name: title,
        service_type: service || "",
        package: packageType || "",
        items: [{
          item_id: service || title,
          item_name: title,
          item_category: service || "service",
          item_variant: packageType || undefined,
          quantity: 1,
          price: price || 0,
        }],
      });
    } catch (_e) { /* non-blocking */ }
  }, [open, service, title, price, packageType]);

  const handleClose = () => {
    if (loading) return;
    onClose?.();
  };

  const handleSubmit = async (e) => {
    e?.preventDefault?.();
    setError("");

    const fullName = form.full_name.trim();
    const email = form.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!fullName) {
      setError("Please enter your full name.");
      return;
    }
    if (!email || !emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    const item = {
      id: `buynow-${Date.now()}`,
      serviceType: service,
      service_name: title,
      amount_cents: Math.round((price || 0) * 100),
      description: packageType || "",
    };

    // Capture lead even if payment is abandoned (same behavior as cart)
    try {
      await base44.functions.invoke("saveAbandonedCart", {
        email,
        full_name: fullName,
        items: [item],
      });
    } catch (_e) { /* non-blocking */ }

    // Persist intake for PaymentSuccess page (same keys the cart uses)
    const intakeData = {
      full_name: fullName,
      email,
      phone: form.phone.trim(),
      company: form.company.trim(),
      notes: form.notes.trim(),
    };
    try {
      localStorage.setItem("checkoutIntakeData", JSON.stringify(intakeData));
      localStorage.setItem("checkoutItem", JSON.stringify(item));
    } catch (_e) { /* non-blocking */ }

    // GA4: add_payment_info before redirect
    try {
      trackEvent("add_payment_info", {
        currency: "USD",
        value: price || 0,
        payment_type: "buy_now",
        // Top-level params so they show up in the standard GA4 Events report
        item_name: title,
        service_type: service || "",
        package: packageType || "",
        items: [{
          item_id: service || title,
          item_name: title,
          item_category: service || "service",
          item_variant: packageType || undefined,
          quantity: 1,
          price: price || 0,
        }],
      });
    } catch (_e) { /* non-blocking */ }

    try {
      const { redirectToCheckout } = await import("@/components/services/usePaymentCheckout");
      await redirectToCheckout({
        service_name: title,
        amount_cents: item.amount_cents,
        customer_email: email,
        customer_name: fullName,
        metadata: {
          service_type: service,
          checkout_step: "buy_now",
          package: packageType,
        },
      });
    } catch (err) {
      console.error("Buy Now checkout failed:", err);
      setError("Payment failed to start. Please try again.");
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md bg-[#161b22] border border-gray-800 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          disabled={loading}
          className="absolute top-3 right-3 p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors disabled:opacity-40"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          <div className="mb-5">
            <p className="text-xs font-bold text-red-400 uppercase tracking-wider mb-1">Buy Now</p>
            <h3 className="text-xl font-bold text-white leading-tight">{title}</h3>
            <p className="text-2xl font-bold text-white mt-2">
              ${(price || 0).toFixed(2)} <span className="text-sm font-normal text-gray-400">USD</span>
            </p>
          </div>

          {!authChecked ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-5 h-5 animate-spin text-red-500" />
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <Input
                placeholder="Full Name *"
                className="bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500"
                value={form.full_name}
                onChange={(e) => setForm((p) => ({ ...p, full_name: e.target.value }))}
                disabled={loading}
                required
              />
              <Input
                type="email"
                placeholder="Email *"
                className="bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                disabled={loading}
                required
              />
              <Input
                type="tel"
                placeholder="Phone (optional)"
                className="bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500"
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                disabled={loading}
              />
              <Input
                placeholder="Company (optional)"
                className="bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500"
                value={form.company}
                onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                disabled={loading}
              />
              <textarea
                placeholder={notesLabel || "Project URL or notes (optional)"}
                className="w-full bg-[#0d1117] border border-gray-700 text-white placeholder:text-gray-500 rounded-lg p-3 min-h-[80px] text-sm focus:outline-none focus:border-red-500 disabled:opacity-60"
                value={form.notes}
                onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                disabled={loading}
              />

              {error && (
                <p className="text-xs text-red-400">{error}</p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-base font-semibold disabled:opacity-60"
              >
                {loading ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Redirecting to payment...</>
                ) : (
                  <><Lock className="w-4 h-4 mr-2" /> Continue to Secure Payment</>
                )}
              </Button>

              <p className="text-[11px] text-gray-500 text-center pt-1">
                You'll be redirected to a secure payment page to complete your purchase.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}