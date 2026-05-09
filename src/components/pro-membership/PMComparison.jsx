import React from "react";
import { Check, Map, Sparkles } from "lucide-react";

const HIGHLIGHT_TOOLS = [
  {
    icon: Map,
    name: "MVP Mapper",
    desc: "Plan unlimited apps end-to-end — features, user flows, audiences, technical requirements, and priorities.",
    bullets: [
      "Unlimited project maps",
      "Unlimited regenerations",
      "Export & duplicate freely",
    ],
  },
  {
    icon: Sparkles,
    name: "Prompt Studio",
    desc: "Engineer, analyze, and refine production-grade prompts. Build a personal prompt library that actually ships results.",
    bullets: [
      "Unlimited prompt generations",
      "Unlimited prompt analysis runs",
      "Save & reuse across projects",
    ],
  },
];

export default function PMComparison() {
  return (
    <section className="py-16 bg-[#0d1117]">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Two tools. Zero limits.
          </h2>
          <p className="text-gray-400 text-base md:text-lg">
            MVP Mapper and Prompt Studio are why most builders join Pro.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {HIGHLIGHT_TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.name}
                className="rounded-2xl bg-gradient-to-br from-red-600/10 to-orange-600/5 border border-red-500/30 p-7 hover:border-red-500/50 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-red-500/15 border border-red-500/40 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-red-400" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-red-400 font-semibold mb-0.5">
                      Pro Highlight
                    </div>
                    <h3 className="text-xl font-bold text-white">{tool.name}</h3>
                  </div>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-5">{tool.desc}</p>

                <ul className="space-y-2.5">
                  {tool.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-gray-200">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-green-500/15 border border-green-500/30 shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-green-400" />
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          Plus unlimited Code Review, Prompt Analyzer, Prompt Engine, KodeAudit, and the API library.
        </p>
      </div>
    </section>
  );
}