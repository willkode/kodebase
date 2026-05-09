import React from "react";
import { CheckCircle2, ArrowRight, Clock, Video } from "lucide-react";

const PLANS = [
  {
    id: "1hr",
    icon: Clock,
    title: "1 Hour Session",
    subtitle: "Quick fixes and focused guidance",
    price: "$75",
    priceNote: "one-time",
    features: [
      "60 minutes live",
      "Screen share + live coding",
      "Bug triage or focused build",
      "Follow-up notes",
    ],
    ctaLabel: "Book 1 hour",
    featured: false,
  },
  {
    id: "2hr",
    icon: Video,
    title: "2 Hour Session",
    subtitle: "Deeper building and debugging",
    price: "$150",
    priceNote: "one-time",
    features: [
      "120 minutes live",
      "Feature builds + debugging",
      "Workflow setup",
      "Priority follow-up",
    ],
    ctaLabel: "Book 2 hours",
    featured: true,
    badge: "Most popular",
  },
];

export default function KSPricing({ onBuy }) {
  return (
    <section id="pricing" className="border-b border-gray-800/50 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            Pricing
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
            Pay per session. No subscriptions.
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            Pick the time you need. Pay once. Get scheduled within days.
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
                    ? "bg-gradient-to-b from-red-500/10 to-[#161b22] border-2 border-red-500/40"
                    : "bg-[#161b22] border border-gray-800 hover:border-gray-700"
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider">
                    {plan.badge}
                  </span>
                )}

                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-red-400" />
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
            );
          })}
        </div>

        <div className="mt-8 max-w-3xl mx-auto bg-blue-500/10 border border-blue-500/20 rounded-xl px-5 py-3.5 text-center">
          <p className="text-blue-200 text-sm">
            After payment, you'll complete intake details and pick a time slot.
          </p>
        </div>
      </div>
    </section>
  );
}