import React from "react";
import { Link } from "react-router-dom";
import { Shield, ArrowRight, Check } from "lucide-react";

const FEATURES = [
  "Scan RLS misconfigurations",
  "Detect code vulnerabilities",
  "AI-generated fix prompts",
  "Free · No signup",
];

export default function ToolsFeatured() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1100px] mx-auto px-6 py-20 md:py-24">
        <div className="text-center mb-10">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            Most popular
          </div>
          <h2 className="font-tools text-3xl md:text-4xl font-bold text-white tracking-tight">
            Start with the tool everyone runs first.
          </h2>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-red-500/20 bg-gradient-to-br from-red-950/40 via-[#161b22] to-[#0d1117] p-8 md:p-12">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative grid md:grid-cols-[1.4fr_1fr] gap-8 md:gap-12 items-center">
            {/* Left content */}
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 mb-5 rounded-full bg-green-500/15 border border-green-500/30">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                <span className="text-[11px] font-bold text-green-300 tracking-wide uppercase">Free</span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-red-400" />
                </div>
                <h3 className="font-tools text-3xl md:text-4xl font-bold text-white tracking-tight">
                  KodeAudit
                </h3>
              </div>

              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                AI security & code auditor for your Base44 app. Scans for RLS issues, vulnerabilities, and code gaps in seconds.
              </p>

              <div className="grid grid-cols-2 gap-2.5 mb-7">
                {FEATURES.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-green-400 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/kodeaudit/tool">
                  <button className="group inline-flex items-center justify-center gap-2 px-6 h-12 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/30 w-full sm:w-auto">
                    Run audit free
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </Link>
                <Link to="/kodeaudit">
                  <button className="inline-flex items-center justify-center gap-2 px-6 h-12 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/15 hover:border-white/30 transition-all w-full sm:w-auto">
                    Learn more
                  </button>
                </Link>
              </div>
            </div>

            {/* Right — mock terminal preview */}
            <div className="relative">
              <div className="rounded-2xl bg-[#0a0e17] border border-white/10 overflow-hidden shadow-2xl">
                <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10 bg-white/[0.02]">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  <div className="ml-2 text-xs text-gray-500 font-mono">audit.log</div>
                </div>
                <div className="p-5 font-mono text-xs leading-relaxed space-y-1.5">
                  <div className="text-green-400">→ Scan complete</div>
                  <div className="text-gray-500">  Entities: 47 checked</div>
                  <div className="text-gray-500">  RLS rules: 124 verified</div>
                  <div className="text-yellow-400">⚠ 3 warnings found</div>
                  <div className="text-red-400">✕ 1 critical issue</div>
                  <div className="text-cyan-400 pt-2">↳ Fix prompt generated</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}