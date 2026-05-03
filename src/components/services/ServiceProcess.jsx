import React from "react";
import { motion } from "framer-motion";

export default function ServiceProcess({ title = "How It Works", steps }) {
  return (
    <section className="py-16 bg-white dark:bg-transparent">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-12">{title}</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-gray-800 rounded-xl p-6 shadow-sm dark:shadow-none"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-700 dark:text-red-400 font-bold text-sm flex-shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="text-slate-900 dark:text-white font-semibold">{step.title}</h3>
              </div>
              {step.desc && <p className="text-slate-700 dark:text-gray-400 text-sm leading-relaxed pl-12">{step.desc}</p>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}