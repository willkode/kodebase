import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, ShieldOff, Bug, Clock } from "lucide-react";

const PAINS = [
  {
    icon: ShieldOff,
    title: "Your app is a security liability",
    body: "Open RLS rules, exposed endpoints, no audit logs. One bad actor and your data is gone.",
  },
  {
    icon: Bug,
    title: "It works… until it breaks",
    body: "Half-baked fixes, hidden bugs, AI-generated spaghetti you can't safely change.",
  },
  {
    icon: Clock,
    title: "You're stuck shipping",
    body: "Stuck on the hard 20% — payments, integrations, performance — that AI alone can't finish.",
  },
];

export default function ProblemSection() {
  return (
    <section className="relative bg-[#0a0e17] py-24 md:py-32">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="max-w-3xl mb-14 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/20 bg-red-500/[0.06] text-xs eyebrow text-red-300 mb-5">
            <AlertTriangle className="w-3 h-3" />
            The Reality
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.05] mb-5">
            AI built it.{" "}
            <span className="text-gray-500">
              Now it's breaking, leaking, or stuck.
            </span>
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            Vibe coding gets you 80% there. The last 20% is where founders lose
            weeks, leak data, and ship things they shouldn't.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {PAINS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group relative rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 hover:bg-white/[0.04] hover:border-white/[0.12] transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-red-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">{p.body}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}