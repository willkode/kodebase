import React from "react";
import { motion } from "framer-motion";

/**
 * Shared section heading used across the redesigned Home2 sections.
 * Keeps typography, eyebrow style, and entrance motion consistent.
 */
export default function SectionHeader({
  eyebrow,
  titleStart,
  titleAccent,
  description,
  align = "center",
  className = "",
}) {
  const isCenter = align === "center";
  return (
    <motion.div
      className={`${isCenter ? "text-center mx-auto" : ""} max-w-2xl mb-12 ${className}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 px-3 py-1 text-[10px] uppercase tracking-[0.28em] font-bold text-red-300 border border-red-500/30 bg-red-500/10 rounded-full mb-5 ${
            isCenter ? "" : ""
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
          {eyebrow}
        </span>
      )}
      <h2
        className="text-3xl sm:text-4xl lg:text-[44px] font-black uppercase tracking-tight leading-[1.05] mb-4"
        style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
      >
        <span className="text-slate-900 dark:text-white">{titleStart} </span>
        <span className="bg-gradient-to-r from-red-600 via-rose-500 to-orange-500 dark:from-red-500 dark:via-rose-400 dark:to-orange-400 bg-clip-text text-transparent">
          {titleAccent}
        </span>
      </h2>
      {description && (
        <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}