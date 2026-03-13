import React from "react";
import { motion } from "framer-motion";

export default function ServiceProcess({ title = "How It Works", steps }) {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl font-bold text-white text-center mb-12">{title}</h2>
        <div className="space-y-5">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex gap-4 items-start"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 font-bold text-sm">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">{step.title}</h3>
                {step.desc && <p className="text-gray-400 text-sm">{step.desc}</p>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}