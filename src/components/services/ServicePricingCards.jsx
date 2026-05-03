import React from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ServicePricingCards({ cards }) {
  return (
    <section className="py-16 bg-white dark:bg-transparent">
      <div className="container mx-auto px-6">
        <div className={`grid gap-6 max-w-4xl mx-auto ${cards.length === 1 ? 'max-w-lg' : cards.length === 2 ? 'sm:grid-cols-2 max-w-3xl' : 'sm:grid-cols-3'}`}>
          {cards.map((card, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-8 text-center shadow-sm dark:shadow-none ${
                card.featured
                  ? "bg-gradient-to-br from-red-50 to-orange-50 border border-red-500/40 dark:from-red-600/15 dark:to-orange-600/10 dark:border-red-500/30"
                  : "bg-white border border-slate-200 dark:bg-[#161b22] dark:border-gray-800"
              }`}
            >
              {card.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-red-600 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide whitespace-nowrap">
                    {card.badge}
                  </span>
                </div>
              )}
              {card.icon && <card.icon className="w-8 h-8 text-red-700 dark:text-red-400 mx-auto mb-4" />}
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{card.title}</h3>
              {card.subtitle && <p className="text-sm text-slate-700 dark:text-gray-400 mb-2">{card.subtitle}</p>}
              <div className="text-5xl font-bold text-slate-900 dark:text-white mb-1">{card.price}</div>
              {card.priceNote && <p className="text-sm text-slate-700 dark:text-gray-400 mb-6">{card.priceNote}</p>}
              <ul className="space-y-2 text-left mb-6">
                {card.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-slate-700 dark:text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                onClick={card.onCTA}
                className={`w-full py-6 text-base font-semibold ${
                  card.featured
                    ? "bg-[#01091d] hover:bg-[#0a1a3a] dark:bg-red-600 dark:hover:bg-red-700 text-white shadow-lg shadow-red-500/25"
                    : "bg-slate-100 border border-slate-300 text-slate-900 hover:bg-slate-200 dark:bg-white/10 dark:border-white/20 dark:text-white dark:hover:bg-white/20"
                }`}
              >
                {card.ctaLabel}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}