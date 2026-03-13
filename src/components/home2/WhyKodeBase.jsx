import React from "react";
import { motion } from "framer-motion";
import { Rocket, Users, Lightbulb } from "lucide-react";

const reasons = [
  {
    icon: Rocket,
    title: "Ship Faster",
    desc: "Stop guessing. Use battle-tested tools, prompts, and workflows designed specifically for the Base44 platform.",
  },
  {
    icon: Users,
    title: "Built by a Builder",
    desc: "Created by Will Kode — 30 years of dev experience distilled into tools that actually solve real problems.",
  },
  {
    icon: Lightbulb,
    title: "Always Free Resources",
    desc: "Guides, videos, prompt templates, and community support — no paywall on the essentials.",
  },
];

export default function WhyKodeBase() {
  return (
    <section className="py-20 bg-[#0a0e17] border-t border-white/5">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="text-3xl sm:text-4xl font-black uppercase mb-3"
            style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
          >
            <span className="text-white">Why </span>
            <span className="text-red-500">KodeBase</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-lg mx-auto">
            The go-to resource hub for every Base44 builder.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={i}
              className="bg-[#111827] border border-white/5 rounded-xl p-8 text-center"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-5">
                <r.icon className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{r.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}