import React from "react";
import { Check } from "lucide-react";

const ITEMS = [
  "Founders building MVPs",
  "Base44 builders",
  "Stuck in a bug loop",
  "Need app structure help",
  "Want live learning",
  "Need direct, no-BS feedback",
];

export default function KSBestFit() {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
              Best fit
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
              Who this is for.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {ITEMS.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 bg-[#161b22] border border-gray-800 hover:border-gray-700 rounded-xl px-5 py-4 transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-green-400" />
                </div>
                <span className="text-gray-200 text-sm md:text-base">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}