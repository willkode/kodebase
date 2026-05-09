import React from "react";
import { MessageSquare, Zap, Workflow } from "lucide-react";

const STEPS = [
  {
    icon: MessageSquare,
    step: "01",
    title: "You ask the agent something",
    desc: "Give the AI a normal request — \"build me a landing page\" or \"review my code\".",
  },
  {
    icon: Zap,
    step: "02",
    title: "The agent activates a skill",
    desc: "The matching skill loads automatically — a focused playbook of rules and best practices.",
  },
  {
    icon: Workflow,
    step: "03",
    title: "You get expert-level output",
    desc: "The skill guides the agent step-by-step so the result follows real engineering and design standards.",
  },
];

export default function ASHowItWorks() {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            How skills work
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
            You chat. They sharpen the answer.
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            No new tools to learn. Skills run quietly in the background to make every response sharper.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.step}
                className="relative p-6 rounded-xl bg-[#161b22] border border-gray-800 hover:border-gray-700 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-red-400" />
                  </div>
                  <span className="text-sm font-bold text-red-400 font-mono">{s.step}</span>
                </div>
                <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}