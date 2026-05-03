import React from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ServicePricingCards({ cards }) {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <div className={`grid gap-6 max-w-4xl mx-auto ${cards.length === 1 ? 'max-w-lg' : cards.length === 2 ? 'sm:grid-cols-2 max-w-3xl' : 'sm:grid-cols-3'}`}>
          {cards.map((card, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-8 text-center ${
                card.featured
                  ? "bg-gradient-to-br from-red-600/15 to-orange-600/10 border border-red-500/30"
                  : "bg-[#161b22] border border-gray-800"
              }`}
            >
              {card.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-red-600 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide whitespace-nowrap">
                    {card.badge}
                  </span>
                </div>
              )}
              {card.icon && <card.icon className="w-8 h-8 text-red-400 mx-auto mb-4" />}
              <h3 className="text-lg font-semibold text-white mb-2">{card.title}</h3>
              {card.subtitle && <p className="text-sm text-gray-400 mb-2">{card.subtitle}</p>}
              <div className="text-5xl font-bold text-white mb-1">{card.price}</div>
              {card.priceNote && <p className="text-sm text-gray-400 mb-6">{card.priceNote}</p>}
              <ul className="space-y-2 text-left mb-6">
                {card.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                onClick={card.onCTA}
                className={`w-full py-6 text-base font-semibold ${
                  card.featured
                    ? "bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-500/25"
                    : "bg-white/10 border border-white/20 text-white hover:bg-white/20"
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