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
                Why I give it away
              </div>
              <h3 className="font-h2v2 text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight mb-3">
                The free stuff <span className="text-red-400">is the proof</span>.
              </h3>
              <p className="text-gray-400 leading-relaxed">
                If the free tools, prompts, and tutorials are this good, imagine what happens when I'm building your app directly.
              </p>
            </div>
            <div className="shrink-0">
              <Link to="/services">
                <button className="group inline-flex items-center gap-2 px-6 h-12 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/30 whitespace-nowrap">
                  See how I can help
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