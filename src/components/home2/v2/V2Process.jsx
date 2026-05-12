import React from "react";
import { MessageSquare, Code, Rocket } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Scope & strategy call",
    description:
      "We map your problem, stack, and goals. I give you a senior assessment — architecture, risk, and the cleanest path forward. Fixed quote, no hourly games.",
  },
  {
    number: "02",
    icon: Code,
    title: "I architect, build & secure",
    description:
      "I write the code, harden the security, optimize performance, and tune the UX for conversion. 20+ years of production experience in every commit.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "You ship — production-ready",
    description:
      "Working app, documented handoff, optional ongoing support via KodeCare or Sentinel Pro. Built to scale, not just to launch.",
  },
];

export default function V2Process() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="max-w-2xl mb-16">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-4">
            How I work
          </div>
          <h2 className="font-h2v2 text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-5">
            Senior delivery.
            <br />
            <span className="text-gray-500">No agency overhead.</span>
          </h2>
          <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
            No discovery decks. No subcontractors. No 6-week kickoffs. You get a 20-year senior developer working directly on your code.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {/* Connector line on desktop */}
          <div className="hidden md:block absolute top-12 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />

          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative p-7 md:p-8 rounded-2xl bg-[#161b22] border border-gray-800"
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shrink-0 shadow-lg shadow-red-500/20">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="font-h2v2 text-5xl font-bold text-gray-800 tracking-tighter leading-none">
                    {step.number}
                  </div>
                </div>
                <h3 className="font-h2v2 text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}