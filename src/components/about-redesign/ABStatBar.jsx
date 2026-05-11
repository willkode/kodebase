import React from "react";
import { motion } from "framer-motion";

const STATS = [
  { value: "28+", label: "Years coding" },
  { value: "OG", label: "Base44 Partner (Top 3)" },
  { value: "Founding", label: "Base44 Ambassador" },
  { value: "10–12 hrs", label: "Daily community support" },
];

export default function ABStatBar() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1200px] mx-auto px-6 py-10 md:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.05, 0.2), ease: "easeOut" }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent leading-none mb-2">
                {s.value}
              </div>
              <div className="text-xs md:text-sm text-gray-400 uppercase tracking-wider">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}