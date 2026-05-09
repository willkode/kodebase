import React from "react";

const STEPS = [
  { step: "01", title: "Place your order", desc: "Fill out the order form with your app details and pay $250." },
  { step: "02", title: "Schedule kickoff call", desc: "Pick a 30-minute slot for a live kickoff with Will." },
  { step: "03", title: "Kickoff call", desc: "Will reviews your app, confirms the plan, and answers questions." },
  { step: "04", title: "Setup & hardening", desc: "Sentinel agent, console, automations, and fixes configured for you." },
  { step: "05", title: "Go live", desc: "Your app is protected and monitoring starts automatically." },
];

export default function SPProcess() {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            How it works
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            From order to live monitoring.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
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