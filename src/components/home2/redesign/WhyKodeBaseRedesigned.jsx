import React from "react";
import { motion } from "framer-motion";
import { Rocket, Users, Lightbulb, Heart } from "lucide-react";
import SectionHeader from "./SectionHeader";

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

export default function WhyKodeBaseRedesigned() {
  return (
    <section className="relative py-20 lg:py-24 bg-white dark:bg-[#0a0e17] border-t border-slate-200 dark:border-white/5 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader
          eyebrow={<><Heart className="w-3 h-3" /> Why Choose Us</>}
          titleStart="Why"
          titleAccent="KodeBase"
          description="The go-to resource hub for every Base44 builder."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="group relative bg-white dark:bg-gradient-to-br dark:from-[#141b28] dark:to-[#0d121c] border border-slate-200 dark:border-white/5 rounded-2xl p-8 text-center hover:border-red-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-red-500/10 overflow-hidden"
            >
              {/* Top accent */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Number badge */}
              <span className="absolute top-4 right-4 text-[10px] font-bold tabular-nums tracking-[0.2em] text-red-400/40 group-hover:text-red-400/70 transition-colors">
                0{i + 1}
              </span>

              <div className="relative inline-flex mb-5">
                <div className="absolute inset-0 bg-red-500/30 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500/20 to-rose-500/10 border border-red-500/30 flex items-center justify-center group-hover:scale-110 group-hover:border-red-500/60 transition-all">
                  <r.icon className="w-6 h-6 text-red-300" />
                </div>
              </div>
              <h3 className="text-slate-900 dark:text-white font-bold text-xl mb-3">{r.title}</h3>
              <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}