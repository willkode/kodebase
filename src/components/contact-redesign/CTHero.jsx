import React from "react";
import { motion } from "framer-motion";
import { Mail, Clock, ShieldCheck } from "lucide-react";

export default function CTHero() {
  return (
    <section className="relative overflow-hidden border-b border-gray-800/50">
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-rose-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-24 relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-500/30 rounded-full px-4 py-1.5 mb-6">
            <Mail className="w-3.5 h-3.5 text-red-400" />
            <span className="text-xs font-semibold text-red-300 tracking-wider uppercase">
              Get in touch
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.05] mb-5">
            Let's talk about{" "}
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              what you're building.
            </span>
          </h1>
          <p className="text-base md:text-lg text-gray-400 leading-relaxed max-w-2xl">
            Questions, project ideas, partnerships, or just want to say hi —
            send a message and I'll get back to you personally.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-red-400" />
              <span>Replies within 24 hours</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-red-400" />
              <span>No spam. No newsletters from this form.</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}