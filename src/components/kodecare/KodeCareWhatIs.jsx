import React from "react";
import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";

export default function KodeCareWhatIs() {
  return (
    <section className="py-16 bg-[#0d1117]">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-white text-center mb-8">What is KodeCare?</h2>
          <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
            <p>
              KodeCare is an ongoing monthly retainer for businesses that need reliable support across development, updates, optimization, troubleshooting, and growth-focused execution.
            </p>
            <p>
              Instead of starting from scratch every time something breaks, needs to be updated, or needs to improve, KodeCare gives you dedicated monthly support so work keeps moving.
            </p>
            <p>
              It is designed for businesses that want consistent progress, faster execution, and a long-term partner they can rely on month after month.
            </p>
          </div>
          <div className="mt-8 bg-[#161b22] border border-red-500/20 rounded-xl p-6 flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0">
              <Lightbulb className="w-5 h-5 text-red-400" />
            </div>
            <p className="text-gray-200 text-sm leading-relaxed">
              Think of KodeCare as your on-demand support partner for development, improvements, and ongoing momentum.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}