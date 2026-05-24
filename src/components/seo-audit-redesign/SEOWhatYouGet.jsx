import React from "react";
import { CheckCircle2 } from "lucide-react";

const ITEMS = [
  "Full SEO audit report",
  "Prioritized issue list",
  "Page-by-page SEO findings",
  "Ready-to-paste Base44 fix prompts",
  "Internal linking recommendations",
  "Metadata and Open Graph recommendations",
  "Indexing and crawlability review",
  "Core Web Vitals and performance checks",
  "Optional implementation by me",
];

export default function SEOWhatYouGet() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            What you get
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
            A full technical SEO audit built specifically for Base44 apps.
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            Everything you need to understand what's hurting your rankings — and exactly how to fix it.
          </p>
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