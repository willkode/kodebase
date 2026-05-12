import React from "react";
import { Link } from "react-router-dom";
import { Library, ArrowRight, Sparkles, Code, Mail, ShieldCheck, Users, Megaphone } from "lucide-react";

const HIGHLIGHTS = [
  { icon: Code, label: "Dev & QA prompts", accent: "text-blue-400", bg: "bg-blue-500/10" },
  { icon: Mail, label: "Email & marketing", accent: "text-orange-400", bg: "bg-orange-500/10" },
  { icon: ShieldCheck, label: "Security & RLS", accent: "text-green-400", bg: "bg-green-500/10" },
  { icon: Users, label: "CRM & support", accent: "text-purple-400", bg: "bg-purple-500/10" },
  { icon: Megaphone, label: "Sales & copy", accent: "text-pink-400", bg: "bg-pink-500/10" },
  { icon: Sparkles, label: "Onboarding & retention", accent: "text-cyan-400", bg: "bg-cyan-500/10" },
];

export default function V2PromptLibrary() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                <Library className="w-5 h-5 text-red-400" />
              </div>
              <span className="text-xs font-semibold text-red-400 tracking-widest uppercase">
                Prompt Library
              </span>
            </div>
            <h2 className="font-h2v2 text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-5">
              Production prompts.
              <br />
              <span className="text-gray-500">Free to use.</span>
            </h2>
            <p className="font-h2v2 text-lg text-gray-400 leading-relaxed mb-7">
              The exact prompts I run on paid client projects — dev, security, RLS, CRM, support, marketing, onboarding. Copy-paste ready.
            </p>
            <Link to="/PromptLibrary">
              <button className="group inline-flex items-center gap-2 px-6 h-12 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/15 hover:border-red-500/40 transition-all">
                Browse the library
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </Link>
          </div>

          {/* Right: category grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    to="/PromptLibrary"
                    className="group flex items-center gap-3 p-5 rounded-xl bg-[#161b22] border border-gray-800 hover:border-red-500/40 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className={`w-10 h-10 rounded-lg ${item.bg} flex items-center justify-center shrink-0`}>
                      <Icon className={`w-5 h-5 ${item.accent}`} />
                    </div>
                    <span className="font-h2v2 text-sm font-semibold text-white leading-tight">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}