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

      <div className="relative max-w-[1300px] mx-auto px-6 pt-16 md:pt-20 lg:pt-24">
        {/* Profile image — absolute background, bottom-right of the wrapper */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute bottom-0 right-0 pointer-events-none z-0"
        >
          {/* Soft glow */}
          <div className="absolute bottom-0 right-10 w-[60%] h-[50%] bg-red-500/20 blur-3xl rounded-full" />
          <img
            src="https://media.base44.com/images/public/6929fb00a7a87c74088419c3/d20df2fff_1will-kode.png"
            alt=""
            className="relative max-h-[700px] xl:max-h-[820px] w-auto object-contain object-bottom"
          />
        </div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-10 lg:gap-12 items-end">
          {/* LEFT — Message + CTAs */}
          <div className="pb-16 lg:pb-28 text-center lg:text-left">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-7 rounded-full bg-red-500/10 border border-red-500/30">
              <Sparkles className="w-3.5 h-3.5 text-red-400" />
              <span className="text-xs font-semibold text-red-300 tracking-wide uppercase">
                Base44 Expert · Full-Stack Since 1997
              </span>
            </div>

            {/* H1 */}
            <h1 className="font-h2v2 text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[0.95] tracking-tight mb-6">
              I build apps.
              <br />
              <span className="bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                And I teach you how.
              </span>
            </h1>

            {/* Sub */}
            <p className="font-h2v2 text-lg md:text-xl text-gray-400 max-w-xl mx-auto lg:mx-0 mb-9 leading-relaxed">
              I'm Will Kode — a full-stack developer since 1997 and a Base44 Expert. I share my tools, prompts, and playbooks for free. If you'd rather I just build it for you, I do that too.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3 mb-10">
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
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span>Coding since 1997</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-gray-800" />
              <div>Certified Base44 Expert</div>
              <div className="hidden sm:block w-px h-4 bg-gray-800" />
              <div>500+ apps shipped</div>
            </div>
          </div>

          {/* RIGHT — empty spacer column on desktop (image lives behind) */}
          <div className="hidden lg:block" />

          {/* Mobile/tablet image — shows inline below text */}
          <div className="lg:hidden relative flex justify-center items-end -mt-4">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[60%] bg-red-500/20 blur-3xl rounded-full pointer-events-none" />
            <img
              src="https://media.base44.com/images/public/6929fb00a7a87c74088419c3/d20df2fff_1will-kode.png"
              alt="Will Kode"
              className="relative max-h-[480px] md:max-h-[600px] w-auto object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}