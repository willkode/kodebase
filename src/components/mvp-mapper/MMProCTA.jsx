import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Crown } from "lucide-react";

export default function MMProCTA() {
  return (
    <section className="relative">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-red-600/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-[1300px] mx-auto px-6 py-20 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative max-w-3xl mx-auto rounded-3xl border border-gray-800 bg-[#0d1117] overflow-hidden"
        >
          {/* Inner glows */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative p-8 md:p-12 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-5 rounded-full bg-red-500/10 border border-red-500/30">
              <Crown className="w-3 h-3 text-red-400" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-red-300">
                Pro Membership
              </span>
            </div>

            <h2 className="font-h2v2 text-3xl md:text-4xl font-bold text-white tracking-tight leading-[1.05] mb-4">
              Ready to plan your MVP?
            </h2>
            <p className="font-h2v2 text-base md:text-lg text-gray-400 max-w-xl mx-auto mb-8 leading-relaxed">
              Unlock unlimited maps, full project exports, and priority access to every tool with Pro.
            </p>

            <button className="group inline-flex items-center justify-center gap-2 h-14 px-8 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/25 hover:shadow-red-600/45 hover:-translate-y-0.5">
              Subscribe — $5/mo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <p className="text-xs text-gray-500 mt-5">
              Cancel anytime · Instant access
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}