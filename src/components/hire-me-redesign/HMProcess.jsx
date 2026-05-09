import React from "react";

const STEPS = [
  { step: "01", title: "Send your brief", desc: "Fill out the quote form with project scope, timeline, and budget." },
  { step: "02", title: "We talk scope", desc: "I review and respond within 48 hours with questions or a quote." },
  { step: "03", title: "Approve & kick off", desc: "Once aligned on scope and price, work begins immediately." },
  { step: "04", title: "Ship it", desc: "Regular updates, clean handoff, and code you can build on." },
];

export default function HMProcess() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            How it works
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            From inquiry to shipped, no surprises.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="relative p-6 rounded-xl bg-[#161b22] border border-gray-800 hover:border-gray-700 transition-colors"
            >
              <span className="text-sm font-bold text-red-400 font-mono mb-3 block">{s.step}</span>
              <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}