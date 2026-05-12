import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function V2ExpertBridge() {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1300px] mx-auto px-6 py-14 md:py-20">
        <div className="relative overflow-hidden rounded-2xl border border-red-500/20 bg-gradient-to-br from-red-950/40 via-[#161b22] to-[#0d1117] p-8 md:p-12">
          <div className="absolute top-0 right-0 w-72 h-72 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
                Proof of expertise
              </div>
              <h3 className="font-h2v2 text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight mb-3">
                The same tools I use <span className="text-red-400">on paid client work</span>.
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Free tools, expert prompts, deep-dive tutorials — open inventory of how I actually build, audit, and ship Base44 apps. Use them yourself, or hand the work to me.
              </p>
            </div>
            <div className="shrink-0">
              <Link to="/services">
                <button className="group inline-flex items-center gap-2 px-6 h-12 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/30 whitespace-nowrap">
                  Hire me instead
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}