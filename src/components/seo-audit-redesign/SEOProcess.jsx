import React from "react";

const STEPS = [
  { step: "01", title: "Choose your package", desc: "Pick SEO Audit, SEO Audit + Fix, or SSR / Prerender Setup." },
  { step: "02", title: "Send your site details", desc: "URL, target keywords, location (for local SEO), and any concerns you already have." },
  { step: "03", title: "I review the site", desc: "Audit from a technical, on-page, and Base44-implementation perspective." },
  { step: "04", title: "You get a prioritized report", desc: "Clear findings ranked by importance. No fluff. No generic checklists." },
  { step: "05", title: "You get fix prompts", desc: "For audit-only clients, ready-to-paste prompts you can use inside Base44." },
  { step: "06", title: "I fix it for you", desc: "For Audit + Fix clients, I apply corrections and run a final verification pass." },
];

export default function SEOProcess() {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            How it works
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            From order to ranked.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="relative p-5 rounded-xl bg-[#161b22] border border-gray-800 hover:border-gray-700 transition-colors"
            >
              <div className="text-sm font-bold text-red-400 mb-3 font-mono">{s.step}</div>
              <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}