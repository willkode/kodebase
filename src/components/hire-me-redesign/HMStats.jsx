import React from "react";

const STATS = [
  { value: "30+", label: "Years experience" },
  { value: "130+", label: "Apps built" },
  { value: "500+", label: "Clients served" },
  { value: "16+", label: "Years marketing" },
];

export default function HMStats() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            Proof
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            30 years. Real shipped work.
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="bg-[#161b22] border border-gray-800 hover:border-red-500/30 rounded-xl p-6 transition-colors"
            >
              <div className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent mb-2">
                {s.value}
              </div>
              <div className="text-gray-400 text-xs font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}