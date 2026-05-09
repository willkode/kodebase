import React from "react";
import { ArrowRight, ScanSearch, Radar } from "lucide-react";

export default function SAFreeTools() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1200px] mx-auto px-6 py-14 md:py-16">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="text-xs font-semibold text-emerald-400 tracking-widest uppercase mb-3">
            Free tools
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight mb-2">
            Want to scan for free first?
          </h2>
          <p className="text-gray-400 text-sm md:text-base">
            Run a quick check yourself before booking a paid audit.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          <a
            href="/kodeaudit"
            className="group flex items-center gap-4 bg-[#161b22] border border-gray-800 hover:border-emerald-500/40 rounded-xl p-5 transition-all hover:-translate-y-0.5"
          >
            <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
              <ScanSearch className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-bold text-sm mb-0.5">Free KodeAudit</h3>
              <p className="text-gray-400 text-xs">AI security & code scanner</p>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
          </a>
          <a
            href="/Sentinel"
            className="group flex items-center gap-4 bg-[#161b22] border border-gray-800 hover:border-emerald-500/40 rounded-xl p-5 transition-all hover:-translate-y-0.5"
          >
            <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
              <Radar className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-bold text-sm mb-0.5">Free Sentinel monitoring</h3>
              <p className="text-gray-400 text-xs">Real-time security alerts</p>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
          </a>
        </div>
      </div>
    </section>
  );
}