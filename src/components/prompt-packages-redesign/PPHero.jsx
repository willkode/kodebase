import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Library, Sparkles } from "lucide-react";

export default function PPHero({ onPrimary, onSecondary }) {
  return (
    <section className="relative overflow-hidden border-b border-gray-800/50">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-6 py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-7 rounded-full bg-red-500/10 border border-red-500/30">
            <Library className="w-3 h-3 text-red-400" />
            <span className="text-xs font-semibold text-red-300 tracking-wide uppercase">
              Limited Time · 45% Off All Packages
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[0.98] tracking-tight mb-6">
            Marketing engines
            <br />
            <span className="bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
              that ship growth.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-9 leading-relaxed">
            Pro-grade prompt systems for social, email, SMS, and auto-blogging — engineered to attract users, nurture leads, and turn attention into growth. Buy what you need, or get the all-in-one bundle.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onPrimary}
              className="group inline-flex items-center justify-center gap-2 px-7 h-14 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/30 hover:shadow-red-600/50 w-full sm:w-auto"
            >
              Browse packages
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <button
              onClick={onSecondary}
              className="inline-flex items-center justify-center gap-2 px-7 h-14 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/15 hover:border-white/30 transition-all w-full sm:w-auto"
            >
              <Sparkles className="w-4 h-4" />
              How it works
            </button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-500">
            <div className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              One-time purchase
            </div>
            <div className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              Lifetime updates
            </div>
            <div className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              Optional done-for-you setup
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}