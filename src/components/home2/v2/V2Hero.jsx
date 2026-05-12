import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Play } from "lucide-react";

export default function V2Hero() {
  return (
    <section className="relative overflow-hidden border-b border-gray-800/50">
      {/* Background image */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://media.base44.com/images/public/6929fb00a7a87c74088419c3/d32a9ead9_Gemini_Generated_Image_cy4o04cy4o04cy4o.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0a0e17]/40" />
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
            src="https://media.base44.com/images/public/6929fb00a7a87c74088419c3/b2ff656b5_will-kode-hero-profile.png"
            alt=""
            className="relative w-auto h-auto object-contain object-bottom"
          />
        </div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-10 lg:gap-12 items-end">
          {/* LEFT — Message + CTAs */}
          <div className="pb-16 lg:pb-28 text-center lg:text-left">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-7 rounded-full bg-red-500/10 border border-red-500/30">
              <Sparkles className="w-3.5 h-3.5 text-red-400" />
              <span className="text-xs font-semibold text-red-300 tracking-wide uppercase">
                Certified Base44 Expert · Hire a Senior AI Developer
              </span>
            </div>

            {/* H1 */}
            <h1 className="font-h2v2 text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[0.95] tracking-tight mb-6 whitespace-nowrap lg:whitespace-normal">
              <span className="whitespace-nowrap">The Base44 Expert</span>
              <br />
              <span className="bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                Serious Brands Trust
              </span>
            </h1>

            {/* Sub */}
            <p className="font-h2v2 text-lg md:text-xl text-gray-400 max-w-xl mx-auto lg:mx-0 mb-9 leading-relaxed">
              I'm Will Kode — full-stack since 1997, 20+ years building production apps, 15+ years in marketing, and a certified Base44 Expert. I architect, audit, secure, and ship AI-first SaaS — the kind that survives real users.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3 mb-10">
              <Link to="/services/hire-me">
                <button className="group inline-flex items-center justify-center gap-2 px-7 h-14 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/30 hover:shadow-red-600/50 hover:-translate-y-0.5 w-full sm:w-auto">
                  Hire Me to Build It
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </Link>
              <Link to="/services/er-service">
                <button className="group inline-flex items-center justify-center gap-2 px-7 h-14 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/15 hover:border-white/30 transition-all w-full sm:w-auto">
                  <Play className="w-4 h-4" />
                  My App is Broken — Help
                </button>
              </Link>
            </div>

            {/* Trust strip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span>Full-stack since 1997</span>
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
              src="https://media.base44.com/images/public/6929fb00a7a87c74088419c3/b2ff656b5_will-kode-hero-profile.png"
              alt="Will Kode"
              className="relative w-auto h-auto object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}