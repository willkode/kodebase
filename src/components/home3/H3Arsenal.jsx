import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Map, SearchCode, Sparkles, Terminal, BookOpen, Shield, ArrowRight, Library, Brain, FileText, Megaphone, Mail, Wrench } from "lucide-react";

const ARSENAL_BG = "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/93fb538fd_generated_image.png";

const TOOLS = [
  { icon: Map, name: "MVP Mapper", desc: "Plan your app architecture", to: "/MVPMapper", color: "#00f0ff" },
  { icon: SearchCode, name: "Code Review", desc: "AI-powered code analysis", to: "/CodeReview", color: "#b026ff" },
  { icon: Sparkles, name: "Prompt Analyzer", desc: "Optimize your prompts", to: "/PromptAnalyzer", color: "#ff2d92" },
  { icon: Terminal, name: "Prompt Engine", desc: "Generate & manage prompts", to: "/PromptEngine", color: "#39ff14" },
  { icon: BookOpen, name: "API Library", desc: "Ready-to-use API prompts", to: "/APILibrary", color: "#00f0ff" },
  { icon: Shield, name: "KodeAudit", desc: "AI security auditor", to: "/kodeaudit", color: "#ff2d92" },
];

const PROMPTS = [
  { icon: Brain, name: "AI & LLM", color: "#00f0ff" },
  { icon: FileText, name: "Content", color: "#b026ff" },
  { icon: Megaphone, name: "Marketing", color: "#ff2d92" },
  { icon: Mail, name: "Email", color: "#39ff14" },
  { icon: Wrench, name: "Dev Ops", color: "#00f0ff" },
  { icon: Library, name: "All Prompts", color: "#b026ff" },
];

export default function H3Arsenal() {
  const [tab, setTab] = useState("tools");
  const items = tab === "tools" ? TOOLS : PROMPTS;

  return (
    <section className="relative border-b border-cyan-500/20 overflow-hidden">
      <div className="absolute inset-0">
        <img src={ARSENAL_BG} alt="" className="w-full h-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05060d] via-[#05060d]/85 to-[#05060d]" />
      </div>

      <div className="relative max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-cyan-400 mb-4 flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
              FREE_ARSENAL
            </div>
            <h2 className="font-h3 text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.05] mb-5">
              Tools and prompts.
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(90deg, #00f0ff, #ff2d92)" }}
              >
                All free. All real.
              </span>
            </h2>
            <p className="font-h3 text-lg text-slate-400 leading-relaxed">
              Battle-tested by me on real apps. Use them, copy them, ship faster.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 font-mono">
          {[
            { id: "tools", label: "TOOLS" },
            { id: "prompts", label: "PROMPTS" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-5 py-2.5 text-xs font-bold tracking-[0.2em] uppercase transition-all ${
                tab === t.id
                  ? "bg-cyan-400 text-black shadow-[0_0_25px_rgba(0,240,255,0.5)]"
                  : "bg-[#0a0e17] text-slate-400 border border-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-300"
              }`}
              style={{
                clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => {
            const Icon = item.icon;
            const inner = (
              <div
                className="group relative p-6 bg-[#0a0e17]/90 border border-cyan-500/15 hover:border-cyan-500/60 transition-all hover:-translate-y-1 h-full backdrop-blur-sm"
                style={{
                  clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))",
                }}
              >
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="w-12 h-12 flex items-center justify-center border"
                    style={{
                      borderColor: `${item.color}66`,
                      backgroundColor: `${item.color}15`,
                      boxShadow: `inset 0 0 20px ${item.color}22`,
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: item.color }} />
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition-all"
                    style={{ color: item.color }}
                  />
                </div>
                <h3 className="font-h3 text-lg font-bold text-white mb-1.5">{item.name}</h3>
                {item.desc && <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>}
              </div>
            );
            if (item.to) return <Link key={item.name} to={item.to}>{inner}</Link>;
            return <Link key={item.name} to="/PromptLibrary">{inner}</Link>;
          })}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <Link to="/Tools">
            <button
              className="inline-flex items-center justify-center gap-2 px-6 h-12 font-mono font-bold text-xs tracking-[0.2em] uppercase text-cyan-300 border border-cyan-400/60 hover:bg-cyan-400/10 transition-all"
              style={{ clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))" }}
            >
              All Tools <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
          <Link to="/PromptLibrary">
            <button
              className="inline-flex items-center justify-center gap-2 px-6 h-12 font-mono font-bold text-xs tracking-[0.2em] uppercase text-fuchsia-300 border border-fuchsia-400/60 hover:bg-fuchsia-400/10 transition-all"
              style={{ clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))" }}
            >
              All Prompts <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}