import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Zap } from "lucide-react";

const HERO_BG = "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/0f792c2ed_generated_image.png";
const PORTRAIT = "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/e4580a0c5_generated_image.png";

export default function H3Hero() {
  return (
    <section className="relative overflow-hidden border-b border-cyan-500/20 min-h-[88vh] flex items-center">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={HERO_BG} alt="" className="w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05060d]/70 via-[#05060d]/40 to-[#05060d]" />
        <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_3px] pointer-events-none mix-blend-overlay opacity-40" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,240,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.08) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1300px] mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-2 gap-12 items-center w-full">
        {/* LEFT */}
        <div>
          {/* HUD eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-7 rounded-sm border border-cyan-400/40 bg-cyan-500/10 backdrop-blur-sm">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
            <span className="text-[10px] font-mono font-bold text-cyan-300 tracking-[0.3em] uppercase">
              SYS://STATUS — ONLINE
            </span>
          </div>

          {/* H1 — glitch */}
          <h1 className="font-h3 text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.9] tracking-tighter mb-6 text-white">
            <span className="block">Build the app.</span>
            <span
              className="block bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(90deg, #00f0ff, #b026ff, #ff2d92)",
                textShadow: "0 0 40px rgba(176,38,255,0.4)",
              }}
            >
              Skip the chaos.
            </span>
          </h1>

          <p className="font-h3 text-lg md:text-xl text-slate-300 max-w-xl mb-9 leading-relaxed">
            I'm Will Kode — full-stack since 1997, Base44 Expert, vibe coder for life.
            Free tools, real prompts, and the playbook to ship faster. Or hand it off and I'll build it.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-10">
            <Link to="/services">
              <button
                className="group relative inline-flex items-center justify-center gap-2 px-7 h-14 font-mono font-bold text-sm tracking-[0.2em] uppercase text-black bg-cyan-400 hover:bg-cyan-300 transition-all w-full sm:w-auto"
                style={{
                  clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))",
                  boxShadow: "0 0 30px rgba(0,240,255,0.5)",
                }}
              >
                <Zap className="w-4 h-4" />
                Deploy My App
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link to="/Tools">
              <button
                className="group inline-flex items-center justify-center gap-2 px-7 h-14 font-mono font-bold text-sm tracking-[0.2em] uppercase text-white bg-transparent border border-magenta-400 hover:bg-fuchsia-500/10 transition-all w-full sm:w-auto"
                style={{
                  borderColor: "#ff2d92",
                  boxShadow: "inset 0 0 20px rgba(255,45,146,0.15), 0 0 20px rgba(255,45,146,0.25)",
                  clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))",
                }}
              >
                Enter Free Arsenal
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>

          {/* Status line */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] tracking-widest uppercase text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full shadow-[0_0_8px_rgba(74,222,128,0.9)]" />
              <span>30Y · Coding</span>
            </div>
            <div className="w-px h-4 bg-cyan-500/30" />
            <div>Base44 Certified</div>
            <div className="w-px h-4 bg-cyan-500/30" />
            <div>500+ Apps Shipped</div>
          </div>
        </div>

        {/* RIGHT — portrait with HUD frame */}
        <div className="relative hidden lg:block">
          <div
            className="relative aspect-[4/5] max-h-[640px] mx-auto"
            style={{ filter: "drop-shadow(0 0 60px rgba(176,38,255,0.35))" }}
          >
            {/* Corner brackets */}
            <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-cyan-400 z-20" />
            <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-fuchsia-400 z-20" />
            <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-fuchsia-400 z-20" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-cyan-400 z-20" />

            {/* HUD label top */}
            <div className="absolute -top-3 left-12 px-3 py-1 bg-[#05060d] border border-cyan-400/60 z-20">
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-cyan-300">
                ID://WILL_KODE
              </span>
            </div>

            {/* HUD label bottom */}
            <div className="absolute -bottom-3 right-12 px-3 py-1 bg-[#05060d] border border-fuchsia-400/60 z-20">
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-fuchsia-300">
                CLASS://EXPERT
              </span>
            </div>

            <img
              src={PORTRAIT}
              alt="Will Kode"
              className="w-full h-full object-cover"
            />

            {/* Scan line overlay on image */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.3)_50%)] bg-[length:100%_3px] mix-blend-overlay opacity-50" />
          </div>
        </div>
      </div>
    </section>
  );
}