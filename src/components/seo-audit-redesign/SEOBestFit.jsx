import React from "react";
import { CheckCircle2 } from "lucide-react";

const ITEMS = [
  "Base44 apps that need organic traffic",
  "Local business websites built in Base44",
  "SaaS apps that need better landing pages",
  "Vibe-coded apps launched without SEO",
  "Service businesses trying to rank locally",
  "E-commerce or marketplace apps",
  "Apps preparing for launch",
  "Sites getting impressions but no clicks",
  "Sites with pages that aren't being indexed",
  "Business owners who don't know what's hurting rankings",
];

export default function SEOBestFit() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            Best fit
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            Built for Base44 apps that need to be found.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ITEMS.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 bg-[#161b22] border border-gray-800 hover:border-red-500/30 rounded-xl px-4 py-3.5 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
              <span className="text-white font-semibold text-sm">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}