import React from "react";

const STEPS = [
  { n: "01", title: "Plan", desc: "Map your MVP visually with AI guidance." },
  { n: "02", title: "Generate", desc: "AI creates your tasks and dev prompts." },
  { n: "03", title: "Build", desc: "Use prompts to code with any AI assistant." },
  { n: "04", title: "Review", desc: "AI analyzes your code for issues." },
  { n: "05", title: "Ship", desc: "Launch with confidence and monitor live." },
];

export default function ToolsWorkflow() {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="max-w-2xl mb-14">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-4">
            How it fits together
          </div>
          <h2 className="font-tools text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-4">
            From idea to launch.
          </h2>
          <p className="font-tools text-lg text-gray-400 leading-relaxed">
            Five steps. Every tool plays a role. Use one — or stack them all.
          </p>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />

          {STEPS.map((step) => (
            <div
              key={step.n}
              className="relative p-5 rounded-xl bg-[#161b22] border border-gray-800 hover:border-gray-700 transition-colors"
            >
              <div className="font-tools text-sm font-bold text-red-400 mb-3 font-mono">{step.n}</div>
              <h3 className="font-tools text-base font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}