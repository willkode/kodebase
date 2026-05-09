import React, { useState } from "react";
import { Mail, Loader2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { base44 } from "@/api/base44Client";
import { trackEvent } from "@/components/GoogleAnalytics";

export default function PMClaimPro({ user }) {
  const [claimEmail, setClaimEmail] = useState("");
  const [claiming, setClaiming] = useState(false);
  const [claimResult, setClaimResult] = useState(null);

  if (!user) {
    return (
      <section className="py-12">
        <div className="container mx-auto px-6 max-w-2xl">
          <div className="rounded-2xl border border-gray-800 bg-[#161b22] p-6 text-center text-sm text-gray-400">
            Already paid but signed up with a different email?{" "}
            <button
              type="button"
              onClick={() => base44.auth.redirectToLogin()}
              className="text-red-400 hover:text-red-300 underline underline-offset-2 font-medium"
            >
              Sign in
            </button>{" "}
            and we'll get your Pro access linked in under a minute.
          </div>
        </div>
      </section>
    );
  }

  const handleClaim = async () => {
    setClaimResult(null);
    const trimmed = (claimEmail || "").trim().toLowerCase();

    trackEvent("claim_pro_attempt", { page: "pro_membership" });

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setClaimResult({ ok: false, message: "Please enter the email you used at checkout." });
      trackEvent("claim_pro_result", { page: "pro_membership", success: false, reason: "invalid_email" });
      return;
    }
    setClaiming(true);
    try {
      const res = await base44.functions.invoke("claimProMembership", { email: trimmed });
      const data = res?.data || { ok: false, message: "Unexpected response." };
      setClaimResult(data);
      trackEvent("claim_pro_result", {
        page: "pro_membership",
        success: !!data.ok,
        reason: data.ok ? "claimed" : (data.message || "unknown").slice(0, 100),
      });
    } catch (e) {
      const msg = e?.response?.data?.error || e?.message || "Claim failed.";
      setClaimResult({ ok: false, message: msg });
      trackEvent("claim_pro_result", {
        page: "pro_membership",
        success: false,
        reason: msg.slice(0, 100),
      });
    } finally {
      setClaiming(false);
    }
  };

  return (
    <section className="py-12">
      <div className="container mx-auto px-6 max-w-2xl">
        <div className="rounded-2xl border border-gray-800 bg-[#161b22] p-6 md:p-8">
          <div className="flex items-center gap-2 mb-2">
            <Mail className="w-4 h-4 text-red-400" />
            <h3 className="text-base font-semibold text-white">Already paid? Let's get you Pro.</h3>
          </div>
          <p className="text-sm text-gray-400 mb-4">
            If you used a different email at Square checkout than your KodeBase login ({user.email}), drop the checkout email below and we'll link your subscription — or your lifetime purchase — to your account in seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <Input
              type="email"
              value={claimEmail}
              onChange={(e) => setClaimEmail(e.target.value)}
              placeholder="email-you-used-at-checkout@example.com"
              className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 h-11 flex-1"
            />
            <Button
              onClick={handleClaim}
              disabled={claiming}
              className="bg-white hover:bg-gray-100 text-gray-900 h-11 px-6 font-semibold disabled:opacity-60"
            >
              {claiming ? <Loader2 className="w-4 h-4 animate-spin" /> : "Claim My Pro Access"}
            </Button>
          </div>
          {claimResult && (
            <div
              className={`mt-3 p-3 rounded-lg text-sm ${
                claimResult.ok
                  ? "bg-green-500/10 border border-green-500/30 text-green-300"
                  : "bg-red-500/10 border border-red-500/30 text-red-300"
              }`}
            >
              {claimResult.ok ? (
                <span className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  {claimResult.message}
                </span>
              ) : (
                claimResult.message
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}