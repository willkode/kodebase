import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Zap } from "lucide-react";

const CTA_BG = "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/968a36fb9_generated_image.png";

export default function H3FinalCTA() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={CTA_BG} alt="" className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05060d] via-[#05060d]/40 to-[#05060d]" />
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_3px] opacity-50" />
      </div>

      <div className="relative max-w-[1300px] mx-auto px-6 py-28 md:py-40 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 rounded-sm border border-cyan-400/40 bg-cyan-500/10 backdrop-blur-sm">
          <Zap className="w-3.5 h-3.5 text-cyan-300" />
          <span className="font-mono text-[10px] font-bold text-cyan-300 tracking-[0.3em] uppercase">
            READY_TO_SHIP
          </span>
        </div>

        <h2 className="font-h3 text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-6">
          Stop spinning.
          <br />
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: "linear-gradient(90deg, #00f0ff, #b026ff, #ff2d92)",
              textShadow: "0 0 60px rgba(176,38,255,0.5)",
            }}
          >
            Start shipping.
          </span>
        </h2>
        <p className="font-h3 text-lg md:text-xl text-slate-300 max-w-xl mx-auto mb-10 leading-relaxed">
          Two paths forward. Both work. Pick yours.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/services">
            <button
              className="group relative inline-flex items-center justify-center gap-2 px-7 h-14 font-mono font-bold text-sm tracking-[0.2em] uppercase text-black bg-cyan-400 hover:bg-cyan-300 transition-all w-full sm:w-auto"
              style={{
                clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))",
                boxShadow: "0 0 35px rgba(0,240,255,0.6)",
              }}
            >
              <Zap className="w-4 h-4" />
              Hire Me to Build It
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <Link to="/Tools">
            <button
              className="inline-flex items-center justify-center gap-2 px-7 h-14 font-mono font-bold text-sm tracking-[0.2em] uppercase text-white bg-transparent border hover:bg-fuchsia-500/10 transition-all w-full sm:w-auto"
              style={{
                borderColor: "#ff2d92",
                boxShadow: "inset 0 0 20px rgba(255,45,146,0.15), 0 0 25px rgba(255,45,146,0.3)",
                clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))",
              }}
            >
              Browse Free Arsenal
            </button>
          </Link>
        </div>

        <div className="mt-10 font-mono text-[11px] tracking-[0.2em] uppercase text-slate-500">
          OR{" "}
          <Link to="/Contact" className="text-cyan-300 hover:text-cyan-200 underline underline-offset-4">
            SEND_MESSAGE
          </Link>
        </div>
      </div>
    </section>
  );
}