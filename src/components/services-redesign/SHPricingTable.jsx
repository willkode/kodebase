import React from "react";
import { DollarSign } from "lucide-react";

export default function SHPricingTable({ items }) {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
              <DollarSign className="w-3.5 h-3.5" />
              Transparent Pricing
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
              Pricing at a glance.
            </h2>
            <p className="text-gray-400 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              No surprise fees. No long contracts. Pay for what you need.
            </p>
          </div>

          <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden divide-y divide-gray-800/80">
            {items.map((p) => (
              <div
                key={p.name}
                className="flex items-center justify-between px-5 md:px-6 py-4 hover:bg-white/[0.02] transition-colors"
              >
                <span className="text-gray-200 text-sm md:text-base">{p.name}</span>
                <span className="text-white font-semibold text-sm md:text-base tabular-nums">
                  {p.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}