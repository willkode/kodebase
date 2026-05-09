import React from "react";
import { motion } from "framer-motion";
import { Layers, GitBranch, FileText, CheckCircle } from "lucide-react";

const FEATURES = [
  {
    icon: Layers,
    title: "Feature Breakdown",
    desc: "Every screen, button, and capability — broken into structured, buildable units.",
  },
  {
    icon: GitBranch,
    title: "User Flows",
    desc: "Complete journey maps so you know exactly how users move through the product.",
  },
  {
    icon: FileText,
    title: "Tech Stack",
    desc: "AI-recommended stack tailored to your idea, scope, and shipping speed.",
  },
  {
    icon: CheckCircle,
    title: "Milestones",
    desc: "Sequenced milestones turned into actionable tasks you can ship against.",
  },
];

export default function MMFeatures() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-24">
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            What you get
          </div>
          <h2 className="font-h2v2 text-3xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-4">
            A complete project plan,<br />in one tool.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.35, delay: Math.min(i * 0.05, 0.15), ease: "easeOut" }}
                className="group bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-2xl p-6 transition-all hover:-translate-y-0.5"
              >
                <div className="w-11 h-11 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-red-400" />
                </div>
                <h3 className="font-h2v2 text-base font-bold text-white mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}