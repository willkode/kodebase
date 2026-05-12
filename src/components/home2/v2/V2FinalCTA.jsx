import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

export default function V2FinalCTA() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1117] to-[#0a0e17]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-600/15 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-[1300px] mx-auto px-6 py-24 md:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full bg-red-500/10 border border-red-500/30">
            <Sparkles className="w-3.5 h-3.5 text-red-400" />
            <span className="text-xs font-semibold text-red-300 tracking-wide uppercase">
              Hire a Base44 Expert
            </span>
          </div>

          <h2 className="font-h2v2 text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[0.95] mb-6">
            Stop guessing.
            <br />
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              Hire the expert.
            </span>
          </h2>
          <p className="font-h2v2 text-lg md:text-xl text-gray-400 max-w-xl mx-auto mb-10 leading-relaxed">
            20+ years of production experience. 500+ apps shipped. Certified Base44 Expert. Let's scope your project today.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/services">
              <button className="group inline-flex items-center justify-center gap-2 px-7 h-14 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/30 hover:shadow-red-600/50 hover:-translate-y-0.5 w-full sm:w-auto">
                Hire Me to Build It
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </Link>
            <Link to="/Contact">
              <button className="inline-flex items-center justify-center gap-2 px-7 h-14 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/15 hover:border-white/30 transition-all w-full sm:w-auto">
                Book a Consultation
              </button>
            </Link>
          </div>

          <div className="mt-10 text-sm text-gray-500">
            Need emergency help?{" "}
            <Link to="/services/er-service" className="text-gray-300 hover:text-white underline underline-offset-4">
              ER Service →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}