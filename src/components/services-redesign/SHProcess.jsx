import React from "react";

const STEPS = [
  { step: "01", title: "Choose", desc: "Pick the service that fits your need." },
  { step: "02", title: "Fill out", desc: "Complete the quick intake form." },
  { step: "03", title: "Book or apply", desc: "Pay, schedule, or submit your project." },
  { step: "04", title: "Get started", desc: "Receive confirmation and next steps." },
];

export default function SHProcess() {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="text-center mb-12">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            How it works
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            Four steps to working together.
          </h2>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />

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