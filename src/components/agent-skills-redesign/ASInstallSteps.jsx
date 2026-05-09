import React from "react";
import { Settings, FileText, Plus, Save } from "lucide-react";

const STEPS = [
  { icon: Settings, num: "01", title: "Open Settings", desc: "Go to your Base44 settings page." },
  { icon: FileText, num: "02", title: "Open Skills", desc: "Click the Skills tab in settings." },
  { icon: Plus, num: "03", title: "Add Skill", desc: "Press \"Add Skill\" then choose \"Start from scratch\"." },
  { icon: Save, num: "04", title: "Paste & Save", desc: "Paste the copied prompt and save the skill." },
];

export default function ASInstallSteps() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            Quick setup
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
            Install a skill in 4 steps.
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            Copy any skill prompt below, then drop it into your Base44 account.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                className="relative p-5 rounded-xl bg-[#161b22] border border-gray-800 hover:border-red-500/30 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-red-400" />
                  </div>
                  <span className="text-xs font-bold text-red-400 font-mono">{s.num}</span>
                </div>
                <h3 className="text-sm font-bold text-white mb-1.5">{s.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}