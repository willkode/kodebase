import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function HeroTerminal({ slide }) {
  return (
    <motion.div
      className="relative hidden lg:block"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-red-500/10">
        <div className="flex items-center gap-2 px-4 py-3 bg-[#111827] border-b border-white/5">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
          <span className="w-3 h-3 rounded-full bg-green-500/40" />
          <AnimatePresence mode="wait">
            <motion.span
              key={slide.terminalTitle}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="ml-3 text-[11px] text-gray-500 font-mono"
            >
              {slide.terminalTitle}
            </motion.span>
          </AnimatePresence>
        </div>
        <div className="bg-[#080c14] p-6 font-mono text-[12px] sm:text-[13px] leading-relaxed min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-2"
            >
              {slide.terminalLines.map((line, i) => (
                <div key={i} className={line.className || ""}>
                  {line.content}
                </div>
              ))}
              <p className="text-gray-600 mt-4 animate-pulse">█</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}