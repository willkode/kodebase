import React from "react";
import { motion } from "framer-motion";

const STATS = [
  { value: "30+", label: "Years building" },
  { value: "100+", label: "Apps shipped" },
  { value: "48hr", label: "Avg turnaround" },
  { value: "5★", label: "Client rating" },
];

export default function ProofBar() {
  return (
    <section className="relative bg-[#0a0e17] border-y border-white/[0.06]">
      <div className="container mx-auto px-6 py-10 md:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="text-center md:text-left"
            >
              <div className="text-3xl md:text-4xl font-bold text-white mb-1 h-display">
                {s.value}
              </div>
              <div className="text-xs eyebrow text-gray-500">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}