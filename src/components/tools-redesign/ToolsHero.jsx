import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export default function ToolsHero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative overflow-hidden border-b border-gray-800/50">
      {/* Subtle ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-red-600/10 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="relative max-w-[1100px] mx-auto px-6 pt-24 md:pt-32 pb-20 md:pb-28 text-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-8 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
          <Sparkles className="w-3.5 h-3.5 text-red-400" />
          <span className="text-xs font-semibold text-gray-300 tracking-wide">
            7 tools · 6 free · No login required
          </span>
        </div>

        {/* H1 */}
        <h1 className="font-tools text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold text-white leading-[0.95] tracking-tight mb-7">
          Free AI tools that
          <br />
          <span className="bg-gradient-to-r from-red-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
            ship apps faster.
          </span>
        </h1>

        {/* Sub */}
        <p className="font-tools text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Seven battle-tested tools. Six are free. All built by a 30-year developer who actually ships.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14">
          <button
            onClick={() => (window.location.href = "/kodeaudit")}
            className="group inline-flex items-center justify-center gap-2 px-7 h-14 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/30 hover:shadow-red-600/50 hover:-translate-y-0.5 w-full sm:w-auto"
          >
            Run KodeAudit Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
          <button
            onClick={() => scrollTo("tools-grid")}
            className="inline-flex items-center justify-center gap-2 px-7 h-14 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/15 hover:border-white/30 transition-all w-full sm:w-auto"
          >
            Browse all tools
          </button>
        </div>

        {/* Trust strip */}
        <div className="inline-flex flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6 py-3 rounded-full bg-white/[0.02] border border-white/5">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            <span>No signup required</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-gray-800" />
          <div className="text-sm text-gray-400">Built by Will Kode</div>
          <div className="hidden sm:block w-px h-4 bg-gray-800" />
          <div className="text-sm text-gray-400">Used by 10,000+ builders</div>
        </div>
      </div>
    </section>
  );
}