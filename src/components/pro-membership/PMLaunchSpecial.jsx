import React from "react";
import { Check, Loader2, Flame, Infinity as InfinityIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

// Launch Special pricing block: Monthly $15/mo vs. Lifetime $25 one-time.
// Lifetime auto-hides after the offer end date below (server time / UTC).
// Page-level handlers fire GA4 cta_click + begin_checkout; these buttons just call them.

const LIFETIME_OFFER_END_ISO = "2026-05-31T23:59:59-05:00"; // CST

export function isLifetimeOfferActive(now = new Date()) {
  return now.getTime() <= new Date(LIFETIME_OFFER_END_ISO).getTime();
}

export default function PMLaunchSpecial({
  onSubscribeMonthly,
  onSubscribeLifetime,
  loadingMonthly,
  loadingLifetime,
}) {
  const lifetimeActive = isLifetimeOfferActive();

  return (
    <section className="py-16">
      <div className="container mx-auto px-6 max-w-5xl">
        {lifetimeActive && (
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-red-500/15 border border-red-500/40 rounded-full px-4 py-1.5">
              <Flame className="w-4 h-4 text-red-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-red-300">
                Launch Special — This Month Only
              </span>
            </div>
          </div>
        )}

        <div className="text-center mb-10 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Pay monthly. Or pay once. Never again.
          </h2>
          <p className="text-gray-400 text-base md:text-lg">
            {lifetimeActive
              ? "Lock in lifetime access for less than two months of Pro — only available through May 31, 2026."
              : "Pay monthly. Cancel anytime."}
          </p>
        </div>

        <div className={`grid gap-6 ${lifetimeActive ? "md:grid-cols-2" : "md:grid-cols-1 max-w-md mx-auto"}`}>
          {/* Monthly */}
          <div className="rounded-2xl border border-gray-800 bg-[#161b22] p-6 md:p-8 flex flex-col">
            <div className="mb-4">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                Monthly
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-4xl md:text-5xl font-bold text-white">$15</span>
                <span className="text-gray-400 text-sm">/ month</span>
              </div>
              <p className="text-sm text-gray-400 mt-2">Cancel anytime.</p>
            </div>

            <ul className="space-y-2.5 mb-6 flex-1">
            {[
              "Unlimited use of every KodeBase tool",
              "Every new tool we ship — included automatically",
              "Cancel in one click, no contract",
            ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Button
              onClick={onSubscribeMonthly}
              disabled={loadingMonthly}
              className="w-full bg-white hover:bg-gray-100 text-gray-900 h-12 text-base font-bold rounded-lg disabled:opacity-60"
            >
              {loadingMonthly ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                "Subscribe — $15/month"
              )}
            </Button>
          </div>

          {/* Lifetime — only when offer is active */}
          {lifetimeActive && (
            <div className="relative rounded-2xl border-2 border-red-500/60 bg-gradient-to-br from-red-600/15 to-orange-600/10 p-6 md:p-8 flex flex-col shadow-lg shadow-red-500/10">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <div className="bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full whitespace-nowrap">
                  Best Value · Limited
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-300 mb-2">
                  <InfinityIcon className="w-3.5 h-3.5" />
                  Lifetime
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl md:text-5xl font-bold text-white">$25</span>
                  <span className="text-gray-300 text-sm">one-time</span>
                </div>
                <p className="text-sm text-gray-300 mt-2">
                  Pay once. Build forever. Never billed again.
                </p>
              </div>

              <ul className="space-y-2.5 mb-6 flex-1">
                {[
                  "Everything in Monthly — for life",
                  "Every future tool we ship — yours, free, forever",
                  "No renewals, no expiration, no price hikes — ever",
                  "Locks in today's price permanently",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-gray-200">
                    <Check className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={onSubscribeLifetime}
                disabled={loadingLifetime}
                className="w-full bg-red-600 hover:bg-red-500 text-white h-12 text-base font-bold uppercase tracking-wide rounded-lg shadow-lg shadow-red-500/25 disabled:opacity-60"
              >
                {loadingLifetime ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  "Get Lifetime — $25"
                )}
              </Button>

              <p className="text-center text-xs text-red-300/80 mt-3">
                Offer ends May 31, 2026
              </p>
            </div>
          )}
        </div>

        <p className="text-center text-xs text-gray-500 mt-8">
          Secure Square checkout. No long-term contract.
        </p>
      </div>
    </section>
  );
}