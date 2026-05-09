import React from "react";

const STATS = [
  { value: "30+", label: "YEARS_BUILDING", color: "#00f0ff" },
  { value: "500+", label: "APPS_SHIPPED", color: "#b026ff" },
  { value: "10K+", label: "VIBE_CODERS_HELPED", color: "#ff2d92" },
  { value: "B44", label: "CERTIFIED_EXPERT", color: "#39ff14" },
];

export default function H3StatsHUD() {
  return (
    <section className="relative border-y border-cyan-500/20 bg-[#070912]">
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(0,240,255,0.03)_50%)] bg-[length:100%_3px]" />
      <div className="max-w-[1300px] mx-auto px-6 py-10">
        <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-cyan-400/70 mb-5 flex items-center gap-3">
          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
          SYS://READOUT
          <span className="flex-1 h-px bg-gradient-to-r from-cyan-500/40 to-transparent" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-cyan-500/15">
          {STATS.map((s) => (
            <div key={s.label} className="md:px-8 first:md:pl-0">
              <div
                className="font-h3 text-4xl md:text-5xl font-black tracking-tighter leading-none mb-2"
                style={{ color: s.color, textShadow: `0 0 25px ${s.color}66` }}
              >
                {s.value}
              </div>
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-500">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}