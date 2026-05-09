import React from "react";
import { Map, Sparkles, SearchCode, Terminal, Shield, BookOpen, MonitorCheck, Zap } from "lucide-react";

const PROPS = [
  {
    icon: Map,
    title: "MVP Mapper",
    desc: "Plan unlimited apps end-to-end — features, user flows, audiences, technical requirements, and priorities.",
  },
  {
    icon: Sparkles,
    title: "Prompt Studio",
    desc: "Engineer, analyze, and refine production-grade prompts. Build a personal prompt library that ships results.",
  },
  {
    icon: SearchCode,
    title: "Code Review",
    desc: "AI-powered analysis of your codebase to surface bugs, vulnerabilities, and architecture issues — uncapped.",
  },
  {
    icon: Terminal,
    title: "Prompt Engine",
    desc: "Generate, organize, and reuse high-leverage prompts across every project you build.",
  },
  {
    icon: Sparkles,
    title: "Prompt Analyzer",
    desc: "Score and optimize any prompt against a strict rubric — unlimited runs, every project.",
  },
  {
    icon: Shield,
    title: "KodeAudit",
    desc: "Run AI-driven security and RLS audits across your apps as often as you need.",
  },
  {
    icon: MonitorCheck,
    title: "Sentinel",
    desc: "Continuous security monitoring with full Pro access to events, actor logs, and console controls.",
  },
  {
    icon: BookOpen,
    title: "API Library",
    desc: "Tap into a curated library of ready-to-use API prompts, with no monthly request cap.",
  },
  {
    icon: Zap,
    title: "Every new tool, free",
    desc: "Pro members get instant access to every new tool the moment it ships — at no extra cost.",
  },
];

export default function PMValueProps() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Every tool. No caps.</h2>
          <p className="text-gray-400 text-base md:text-lg">
            Pro unlocks the full KodeBase toolkit — the same tools Will Kode uses to plan, build, audit, and ship his own apps.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {PROPS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="p-6 rounded-2xl border bg-[#161b22] border-gray-800 hover:border-gray-700 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl border bg-red-500/10 border-red-500/30 flex items-center justify-center shrink-0">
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