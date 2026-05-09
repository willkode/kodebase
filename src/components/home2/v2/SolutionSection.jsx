import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ShieldCheck, Wrench, Headphones, Briefcase, Heart, Target, ArrowUpRight } from "lucide-react";

const SERVICES = [
  {
    icon: Briefcase,
    title: "Hire Me",
    desc: "Custom builds, complex integrations, and the hard 20% AI can't finish.",
    href: "/services/hire-me",
    accent: "from-red-500/20 to-orange-500/10",
    ring: "border-red-500/20",
    iconColor: "text-red-400",
    featured: true,
  },
  {
    icon: ShieldCheck,
    title: "Security Audit + Fix",
    desc: "Every entity, RLS rule, and backend function reviewed and hardened. All issues fixed.",
    href: "/services/security-audit",
    accent: "from-emerald-500/15 to-teal-500/5",
    ring: "border-emerald-500/15",
    iconColor: "text-emerald-400",
  },
  {
    icon: Headphones,
    title: "Kode Sessions",
    desc: "1-on-1 expert sessions. Stuck on something? Book a block of time and we solve it.",
    href: "/services/kode-sessions",
    accent: "from-violet-500/15 to-purple-500/5",
    ring: "border-violet-500/15",
    iconColor: "text-violet-300",
  },
  {
    icon: Wrench,
    title: "ER Service",
    desc: "App down? Critical bug? I drop everything and fix it — fast.",
    href: "/services/er-service",
    accent: "from-amber-500/15 to-orange-500/5",
    ring: "border-amber-500/15",
    iconColor: "text-amber-400",
  },
  {
    icon: Heart,
    title: "KodeCare",
    desc: "Monthly retainer. Ongoing maintenance, fixes, and improvements without the agency price.",
    href: "/services/kodecare",
    accent: "from-pink-500/15 to-rose-500/5",
    ring: "border-pink-500/15",
    iconColor: "text-pink-400",
  },
  {
    icon: Target,
    title: "Go To Market",
    desc: "You built it. Now build the audience. Done-with-you marketing strategy.",
    href: "/services/go-to-market",
    accent: "from-cyan-500/15 to-blue-500/5",
    ring: "border-cyan-500/15",
    iconColor: "text-cyan-400",
  },
];

export default function SolutionSection() {
  return (
    <section className="relative bg-[#0a0e17] py-24 md:py-32 border-t border-white/[0.04]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="max-w-3xl mb-14 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-xs eyebrow text-gray-300 mb-5">
            What I Do
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.05] mb-5">
            Six ways I help you{" "}
            <span className="text-gray-500">actually ship.</span>
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            Pick the one that matches where you're stuck. Every engagement is led
            personally by Will — no agencies, no junior devs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link
                  to={s.href}
                  className={`group relative block h-full rounded-2xl border ${s.ring} bg-gradient-to-br ${s.accent} p-7 transition-all hover:-translate-y-1 hover:border-white/30 ${s.featured ? "ring-1 ring-red-500/30" : ""}`}
                >
                  {s.featured && (
                    <div className="absolute -top-2.5 left-7 px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold uppercase tracking-wider">
                      Most popular
                    </div>
                  )}
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center ${s.iconColor}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-white group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}