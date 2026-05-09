import React from "react";
import { Check, Map, Sparkles, SearchCode, Terminal, Shield, BookOpen, MonitorCheck } from "lucide-react";

const TOOLS = [
  {
    icon: Map,
    name: "MVP Mapper",
    desc: "Plan unlimited apps — features, flows, requirements, and priorities.",
  },
  {
    icon: Sparkles,
    name: "Prompt Studio",
    desc: "Engineer, analyze, and refine production-grade prompts on demand.",
  },
  {
    icon: SearchCode,
    name: "Code Review",
    desc: "AI-powered code analysis for bugs, security, and architecture.",
  },
  {
    icon: Terminal,
    name: "Prompt Engine",
    desc: "Generate and manage high-leverage prompts across projects.",
  },
  {
    icon: Sparkles,
    name: "Prompt Analyzer",
    desc: "Score and optimize any prompt with a strict quality rubric.",
  },
  {
    icon: Shield,
    name: "KodeAudit",
    desc: "AI security and RLS audits for your Base44 apps.",
  },
  {
    icon: MonitorCheck,
    name: "Sentinel",
    desc: "Continuous security monitoring with full console access.",
  },
  {
    icon: BookOpen,
    name: "API Library",
    desc: "Curated, ready-to-use API prompts with no request cap.",
  },
];

export default function PMComparison() {
  return (
    <section className="py-16 bg-[#0d1117]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            One subscription. Every tool. Zero caps.
          </h2>
          <p className="text-gray-400 text-base md:text-lg">
            No tiers. No add-ons. No "upgrade for full access." If it's a KodeBase tool, Pro unlocks all of it.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.name}
                className="rounded-2xl bg-[#161b22] border border-gray-800 p-5 hover:border-red-500/30 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-red-400" />
                  </div>
                  <h3 className="text-base font-bold text-white">{tool.name}</h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-3">{tool.desc}</p>
                <div className="flex items-center gap-2 text-xs text-green-400">
                  <Check className="w-3.5 h-3.5" />
                  <span>Unlimited on Pro</span>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          Plus first access to every new tool we ship — included the moment it goes live.
        </p>
      </div>
    </section>
  );
}