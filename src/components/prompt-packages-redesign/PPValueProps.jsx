import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Layers, ShieldCheck, Library } from "lucide-react";

const ITEMS = [
  { icon: Sparkles, title: "Battle-tested", desc: "Field-tested on real production builds — not theory." },
  { icon: Layers, title: "Structured systems", desc: "Prompts engineered to produce consistent, high-grade output every time." },
  { icon: ShieldCheck, title: "Production quality", desc: "Built for shipping real products, not toy experiments." },
  { icon: Library, title: "Lifetime updates", desc: "When prompts get better, you get the updates — free, forever." },
];

export default function PPValueProps() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            Why prompt packages
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            Engineered systems, not random prompts.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ITEMS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.35, delay: Math.min(i * 0.05, 0.2), ease: "easeOut" }}
                className="bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-xl p-5 transition-all hover:-translate-y-0.5"
              >
                <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
                  <Icon className="w-4 h-4 text-red-400" />
                </div>
                <h3 className="text-white font-bold text-sm mb-1.5">{item.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}