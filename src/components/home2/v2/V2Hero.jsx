import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Play } from "lucide-react";

export default function V2Hero() {
  return (
    <section className="relative overflow-hidden border-b border-gray-800/50">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(239,68,68,0.08),transparent_50%)]" />
      </div>

      <div className="relative max-w-[1300px] mx-auto px-6 pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full bg-red-500/10 border border-red-500/30">
            <Sparkles className="w-3.5 h-3.5 text-red-400" />
            <span className="text-xs font-semibold text-red-300 tracking-wide uppercase">
              30 Years Building · Now Building Out Loud
            </span>
          </div>

          {/* H1 */}
          <h1 className="font-h2v2 text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight mb-6">
            I share everything.
            <br />
            <span className="bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
              Free.
            </span>
          </h1>

          {/* Sub */}
          <p className="font-h2v2 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            I'm Will Kode — a 30-year developer. The tools, prompts, videos, and articles below are all free. If you'd rather I just build it for you, I do that too.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14">
            <Link to="/Tools">
              <button className="group inline-flex items-center justify-center gap-2 px-7 h-14 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/30 hover:shadow-red-600/50 hover:-translate-y-0.5 w-full sm:w-auto">
                <Play className="w-4 h-4" />
                Explore Free Tools
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </Link>
            <Link to="/services">
              <button className="group inline-flex items-center justify-center gap-2 px-7 h-14 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/15 hover:border-white/30 transition-all w-full sm:w-auto">
                Or hire me to build it
              </button>
            </Link>
          </div>

          {/* Trust strip */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span>30 years building software</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-gray-800" />
            <div>Base44 Expert</div>
            <div className="hidden sm:block w-px h-4 bg-gray-800" />
            <div>500+ apps shipped</div>
          </div>
        </div>
      </div>
    </section>
  );
}