import React from "react";
import { CheckCircle2, ArrowRight, Eye, Lock } from "lucide-react";

const PLANS = [
  {
    id: "audit",
    icon: Eye,
    title: "Security Audit",
    subtitle: "Report + fix prompts",
    price: "$50",
    priceNote: "one-time",
    features: [
      "RLS & permission review",
      "Auth flow analysis",
      "Data exposure check",
      "Vulnerability report",
      "Copy-paste fix prompts",
    ],
    ctaLabel: "Start Security Audit",
    featured: false,
  },
  {
    id: "audit-fix",
    icon: Lock,
    title: "Security Audit + Fix",
    subtitle: "Report + remediation",
    price: "$125",
    priceNote: "one-time",
    features: [
      "Everything in Security Audit",
      "All vulnerabilities patched",
      "RLS rules fixed",
      "Verified secure after fix",
    ],
    ctaLabel: "Buy Audit + Fix",
    featured: true,
    badge: "Recommended",
  },
];

export default function SAPricing({ onBuy }) {
  return (
    <section id="pricing" className="border-b border-gray-800/50 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-semibold text-emerald-400 tracking-widest uppercase mb-3">
            Pricing
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
            Two ways to lock it down.
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            Pay once. Get a security report (or a hardened app) within 24–48 hours.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">
          {PLANS.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-2xl p-7 transition-all hover:-translate-y-0.5 ${
                  plan.featured
                    ? "bg-gradient-to-b from-emerald-500/10 to-[#161b22] border-2 border-emerald-500/40"
                    : "bg-[#161b22] border border-gray-800 hover:border-gray-700"
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider">
                    {plan.badge}
                  </span>
                )}

                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg leading-tight">{plan.title}</h3>
                    <p className="text-gray-500 text-xs">{plan.subtitle}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <span className="text-5xl font-bold text-white tracking-tight">{plan.price}</span>
                  <span className="text-gray-500 text-sm ml-2">{plan.priceNote}</span>
                </div>

                <ul className="space-y-2.5 mb-7 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-gray-300 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onBuy(plan.id)}
                  className={`group w-full inline-flex items-center justify-center gap-2 h-12 font-semibold rounded-xl transition-all ${
                    plan.featured
                      ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30"
                      : "bg-white/5 hover:bg-white/10 text-white border border-white/15 hover:border-white/30"
                  }`}
                >
                  {plan.ctaLabel}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}