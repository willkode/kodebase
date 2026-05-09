import React from "react";
import { Map, Sparkles, Zap, ShieldCheck } from "lucide-react";

const PROPS = [
  {
    icon: Map,
    title: "Unlimited MVP Mapper",
    desc: "Map out unlimited app ideas — features, user flows, technical requirements, priorities. Turn rough ideas into structured MVP plans on demand.",
    highlight: true,
  },
  {
    icon: Sparkles,
    title: "Unlimited Prompt Studio",
    desc: "Craft, analyze, and refine production-grade prompts as often as you want. Build a personal library of prompts that actually ship results.",
    highlight: true,
  },
  {
    icon: Zap,
    title: "Every other tool, uncapped",
    desc: "Code Review, Prompt Analyzer, Prompt Engine, KodeAudit, the API library — all included with no monthly limits.",
  },
  {
    icon: ShieldCheck,
    title: "Cancel anytime",
    desc: "Month-to-month, no contracts. Cancel and you keep Pro through the end of your billing cycle.",
  },
];

export default function PMValueProps() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Built for builders who ship</h2>
          <p className="text-gray-400 text-base md:text-lg">
            MVP Mapper and Prompt Studio are the two tools serious KodeBase users live in. Pro removes the cap.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {PROPS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className={`p-6 rounded-2xl border transition-colors ${
                  p.highlight
                    ? "bg-gradient-to-br from-red-600/10 to-orange-600/5 border-red-500/30 hover:border-red-500/50"
                    : "bg-[#161b22] border-gray-800 hover:border-gray-700"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${
                    p.highlight
                      ? "bg-red-500/15 border-red-500/40"
                      : "bg-red-500/10 border-red-500/30"
                  }`}>
                    <Icon className="w-5 h-5 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white mb-1.5">{p.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}