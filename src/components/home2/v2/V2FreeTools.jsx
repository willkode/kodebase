import React from "react";
import { Link } from "react-router-dom";
import { Map, SearchCode, Sparkles, Terminal, BookOpen, Shield, ArrowRight } from "lucide-react";

const TOOLS = [
  { name: "MVP Mapper", desc: "Plan your app architecture", href: "/MVPMapper", icon: Map, accent: "text-blue-400", bg: "bg-blue-500/10" },
  { name: "Code Review", desc: "AI-powered code analysis", href: "/CodeReview", icon: SearchCode, accent: "text-red-400", bg: "bg-red-500/10" },
  { name: "Prompt Analyzer", desc: "Optimize your prompts", href: "/PromptAnalyzer", icon: Sparkles, accent: "text-purple-400", bg: "bg-purple-500/10" },
  { name: "Prompt Engine", desc: "Generate & manage prompts", href: "/PromptEngine", icon: Terminal, accent: "text-cyan-400", bg: "bg-cyan-500/10" },
  { name: "API Library", desc: "Ready-to-use API prompts", href: "/APILibrary", icon: BookOpen, accent: "text-orange-400", bg: "bg-orange-500/10" },
  { name: "KodeAudit", desc: "AI security & code auditor", href: "/kodeaudit", icon: Shield, accent: "text-green-400", bg: "bg-green-500/10" },
];

export default function V2FreeTools() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-4">
              Free Base44 Toolkit
            </div>
            <h2 className="font-h2v2 text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-5">
              The same gear I use on paid builds.
            </h2>
            <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
              Six production-grade tools — plan, prompt, audit, and ship. Free because the bar should be higher.
            </p>
          </div>
          <Link to="/Tools" className="hidden md:inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-semibold text-sm">
            View all tools
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.name}
                to={tool.href}
                className="group relative p-7 rounded-2xl bg-[#161b22] border border-gray-800 hover:border-red-500/40 transition-all duration-200 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl ${tool.bg} flex items-center justify-center mb-5`}>
                  <Icon className={`w-6 h-6 ${tool.accent}`} />
                </div>
                <div className="flex items-baseline justify-between mb-2 gap-3">
                  <h3 className="font-h2v2 text-xl font-bold text-white">{tool.name}</h3>
                  <span className="text-xs text-gray-500 font-medium shrink-0">Free</span>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed mb-5">{tool.desc}</p>
                <div className={`inline-flex items-center gap-1.5 text-sm font-semibold ${tool.accent} group-hover:gap-2.5 transition-all`}>
                  Open tool
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 md:hidden text-center">
          <Link to="/Tools" className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-semibold text-sm">
            View all tools
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}