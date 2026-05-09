import React from "react";
import { motion } from "framer-motion";
import { Lightbulb, Map, ListChecks } from "lucide-react";

const STEPS = [
  {
    num: "01",
    icon: Lightbulb,
    title: "Describe your idea",
    desc: "Type a few sentences about what you want to build. The more detail, the better the map.",
  },
  {
    num: "02",
    icon: Map,
    title: "Get your MVP map",
    desc: "AI breaks it into features, user flows, tech stack, and a clear scope you can actually ship.",
  },
  {
    num: "03",
    icon: ListChecks,
    title: "Build with milestones",
    desc: "Walk away with structured tasks and a roadmap — ready for Base44 or any builder you choose.",
  },
];

export default function MMHowItWorks() {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-24">
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            How it works
          </div>
          <h2 className="font-h2v2 text-3xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-4">
            Three steps. No fluff.
          </h2>
          <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
            From blank page to a structured plan you can hand to a developer — or build yourself.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-5">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.35, delay: Math.min(i * 0.05, 0.15), ease: "easeOut" }}
                className="group relative bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-2xl p-6 md:p-7 transition-all hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-11 h-11 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-red-400" />
                  </div>
                  <span className="font-h2v2 text-3xl font-bold text-gray-700 group-hover:text-red-500/40 transition-colors">
                    {s.num}
                  </span>
                </div>
                <h3 className="font-h2v2 text-lg font-bold text-white mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {s.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}