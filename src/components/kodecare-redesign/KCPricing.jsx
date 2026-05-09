import React from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";

const PLANS = [
  {
    id: "kodecare-10",
    title: "KodeCare 10",
    subtitle: "10 hours per month",
    price: "$500",
    priceNote: "/month",
    features: [
      "10 dedicated hours",
      "Priority scheduling",
      "Ongoing support access",
      "Best for maintenance and small improvements",
    ],
    ctaLabel: "Get KodeCare 10",
    featured: false,
  },
  {
    id: "kodecare-20",
    title: "KodeCare 20",
    subtitle: "20 hours per month",
    price: "$1,000",
    priceNote: "/month",
    features: [
      "20 dedicated hours",
      "Priority scheduling",
      "Better continuity",
      "Best for recurring support and active projects",
    ],
    ctaLabel: "Get KodeCare 20",
    featured: true,
    badge: "Most popular",
  },
  {
    id: "kodecare-40",
    title: "KodeCare 40",
    subtitle: "40 hours per month",
    price: "$2,000",
    priceNote: "/month",
    features: [
      "40 dedicated hours",
      "Top priority access",
      "Deepest continuity",
      "Best for consistent execution and deeper support",
    ],
    ctaLabel: "Get KodeCare 40",
    featured: false,
  },
];

export default function KCPricing({ onBuy }) {
  return (
    <section id="pricing" className="border-b border-gray-800/50 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            Pricing
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
            Pick your monthly capacity.
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            Standard rate <span className="text-white font-semibold">$75/hr</span> · Retainer rate <span className="text-red-400 font-semibold">$50/hr</span>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-2xl p-7 transition-all hover:-translate-y-0.5 ${
                plan.featured
                  ? "bg-gradient-to-b from-red-500/10 to-[#161b22] border-2 border-red-500/40"
                  : "bg-[#161b22] border border-gray-800 hover:border-gray-700"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider">
                  {plan.badge}
                </span>
              )}

              <div className="mb-5">
                <h3 className="text-white font-bold text-xl leading-tight">{plan.title}</h3>
                <p className="text-gray-500 text-xs mt-1">{plan.subtitle}</p>
              </div>

              <div className="mb-6">
                <span className="text-5xl font-bold text-white tracking-tight">{plan.price}</span>
                <span className="text-gray-500 text-sm ml-2">{plan.priceNote}</span>
              </div>

              <ul className="space-y-2.5 mb-7 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-gray-300 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onBuy(plan.id)}
                className={`group w-full inline-flex items-center justify-center gap-2 h-12 font-semibold rounded-xl transition-all ${
                  plan.featured
                    ? "bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/30"
                    : "bg-white/5 hover:bg-white/10 text-white border border-white/15 hover:border-white/30"
                }`}
              >
                {plan.ctaLabel}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 max-w-3xl mx-auto bg-blue-500/10 border border-blue-500/20 rounded-xl px-5 py-3.5 text-center">
          <p className="text-blue-200 text-xs leading-relaxed">
            Retainers reserve dedicated monthly capacity and are billed in advance. Unused hours expire at the end of the billing cycle and do not roll over.
          </p>
        </div>
      </div>
    </section>
  );
}