import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Briefcase, Wrench, Wrench as Tools, ArrowRight } from "lucide-react";

const PATHS = [
  {
    icon: Briefcase,
    label: "Need a build?",
    title: "Hire Me",
    desc: "Custom apps, MVPs, AI agents, and full builds — done right.",
    href: "/services/hire-me",
    primary: true,
  },
  {
    icon: Wrench,
    label: "Have an emergency?",
    title: "ER Service",
    desc: "Broken app or stuck deployment? Fast turnaround when it matters.",
    href: "/services/er-service",
  },
  {
    icon: Tools,
    label: "Just exploring?",
    title: "Browse Free Tools",
    desc: "MVP Mapper, Code Review, Prompt Analyzer, Sentinel — all free.",
    href: "/Tools",
  },
];

export default function ABFinalCTA() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-red-600/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-24 relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-4">
            Where do you want to go from here?
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            Pick the path that fits your situation. I'll meet you where you are.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {PATHS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.05, 0.15), ease: "easeOut" }}
              >
                <Link to={p.href} className="block h-full">
                  <div
                    className={`group h-full rounded-xl p-6 transition-all hover:-translate-y-0.5 border ${
                      p.primary
                        ? "bg-gradient-to-br from-red-600/15 to-rose-500/5 border-red-500/40 hover:border-red-400"
                        : "bg-[#161b22] border-gray-800 hover:border-red-500/40"
                    }`}
                  >
                    <div className="w-11 h-11 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-red-400" />
                    </div>
                    <div className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-1.5">
                      {p.label}
                    </div>
                    <h3 className="text-white font-bold text-lg mb-2">{p.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">{p.desc}</p>
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-red-400 group-hover:text-red-300 transition-colors">
                      Continue
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <Link
            to="/Contact"
            className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors"
          >
            Or just say hi
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}