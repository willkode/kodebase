import React from "react";
import { motion } from "framer-motion";
import { Rocket, Target, Eye } from "lucide-react";

const PRINCIPLES = [
  {
    icon: Rocket,
    title: "Ship, then polish",
    desc: "Production-first thinking. We get it live, gather real signal, and iterate fast — instead of polishing in a vacuum.",
  },
  {
    icon: Target,
    title: "Own the outcome",
    desc: "I take responsibility for uptime, delivery, and results — not just for writing the code and walking away.",
  },
  {
    icon: Eye,
    title: "No black boxes",
    desc: "You'll always understand what I built and why. Documentation, walkthroughs, and clean handoffs come standard.",
  },
];

export default function ABPrinciples() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            How I work
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            Three principles I won't compromise on.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {PRINCIPLES.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.05, 0.15), ease: "easeOut" }}
                className="group bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-xl p-6 transition-all hover:-translate-y-0.5"
              >
                <div className="w-11 h-11 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-red-400" />
                </div>
                <h3 className="text-white font-bold text-base mb-2">{p.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}