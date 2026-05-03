import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ServiceFAQ({ title = "Frequently Asked Questions", items }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-16 bg-[#0d1117]">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-3xl font-bold text-white text-center mb-12">{title}</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className={`bg-[#161b22] border rounded-xl p-5 cursor-pointer transition-all hover:border-gray-600 ${isOpen ? "border-red-500/30" : "border-gray-800"}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-white text-sm font-semibold">{item.q}</h3>
                  <ChevronDown className={`w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </div>
                <AnimatePresence>
                  {isOpen && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-gray-400 text-sm leading-relaxed mt-3 overflow-hidden"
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