import React from "react";
import { motion } from "framer-motion";

const STEPS = [
  {
    num: "01",
    title: "Tell me what's broken",
    body: "Quick intake form or a free 15-min call. I assess fit and scope on the spot.",
  },
  {
    num: "02",
    title: "Get a clear plan + price",
    body: "Fixed scope, fixed timeline, fixed price. No hourly creep, no vague estimates.",
  },
  {
    num: "03",
    title: "I build / fix / audit",
    body: "Daily updates. You see progress in real time. Questions answered same-day.",
  },
  {
    num: "04",
    title: "Ship it. Sleep at night.",
    body: "Code reviewed, tested, documented. 30-day support included on every project.",
  },
];

export default function ProcessSection() {
  return (
    <section className="relative bg-[#0a0e17] py-24 md:py-32 border-t border-white/[0.04]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="max-w-3xl mb-14 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-xs eyebrow text-gray-300 mb-5">
            How It Works
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.05] mb-5">
            Simple process.{" "}
            <span className="text-gray-500">Real outcomes.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 hover:bg-white/[0.04] hover:border-white/[0.14] transition-all"
            >
              <div className="text-5xl font-bold text-white/10 mb-4 h-display tabular-nums">
                {step.num}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">{step.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}