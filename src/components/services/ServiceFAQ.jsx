import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ServiceFAQ({ title = "Frequently Asked Questions", items }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-16 bg-slate-50 dark:bg-[#0d1117]">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-12">{title}</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className={`bg-white dark:bg-[#161b22] border rounded-xl p-5 cursor-pointer transition-all hover:border-slate-300 dark:hover:border-gray-600 shadow-sm dark:shadow-none ${isOpen ? "border-red-500/40" : "border-slate-200 dark:border-gray-800"}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-slate-900 dark:text-white text-sm font-semibold">{item.q}</h3>
                  <ChevronDown className={`w-4 h-4 text-slate-500 dark:text-gray-500 flex-shrink-0 mt-0.5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </div>
                <AnimatePresence>
                  {isOpen && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-slate-700 dark:text-gray-400 text-sm leading-relaxed mt-3 overflow-hidden"
                    >
                      {item.a}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}