import React from "react";

const STEPS = [
  { step: "01", title: "Choose your package", desc: "Security Audit or Audit + Fix." },
  { step: "02", title: "Complete intake", desc: "Share your app URL, roles, and security concerns." },
  { step: "03", title: "Pay", desc: "Quick checkout via Stripe." },
  { step: "04", title: "Optional access", desc: "Provide login (or work from screenshots & URL)." },
  { step: "05", title: "Review starts", desc: "Security-focused analysis begins immediately." },
  { step: "06", title: "Receive findings", desc: "Severity-ranked report with fix prompts in 24–48hrs." },
];

export default function SAProcess() {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-semibold text-emerald-400 tracking-widest uppercase mb-3">
            How it works
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            From order to hardened app.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="relative p-5 rounded-xl bg-[#161b22] border border-gray-800 hover:border-gray-700 transition-colors"
            >
              <div className="text-sm font-bold text-emerald-400 mb-3 font-mono">{s.step}</div>
              <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}