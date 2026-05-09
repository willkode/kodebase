import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Wrench, Headphones, Heart } from "lucide-react";

const SERVICES = [
  {
    icon: Wrench,
    title: "ER Service",
    desc: "Fast-turnaround emergency repair for critical bugs, broken logic, and security issues.",
    href: "/services/er-service",
    cta: "Get emergency fix",
    accent: "red",
  },
  {
    icon: Headphones,
    title: "Kode Sessions",
    desc: "1-on-1 live sessions with Will Kode. Walk through your code, debug, plan, or learn together.",
    href: "/services/kode-sessions",
    cta: "Book a session",
    accent: "blue",
  },
  {
    icon: Heart,
    title: "KodeCare",
    desc: "Monthly support retainer for ongoing development, fixes, and improvements at a discounted rate.",
    href: "/services/kodecare",
    cta: "Learn about KodeCare",
    accent: "purple",
  },
];

const accentMap = {
  red: { iconBg: "bg-red-500/15 border-red-500/30", iconColor: "text-red-400", btn: "bg-red-600 hover:bg-red-500" },
  blue: { iconBg: "bg-blue-500/15 border-blue-500/30", iconColor: "text-blue-400", btn: "bg-blue-600 hover:bg-blue-500" },
  purple: { iconBg: "bg-purple-500/15 border-purple-500/30", iconColor: "text-purple-400", btn: "bg-purple-600 hover:bg-purple-500" },
};

export default function PDServicesCTA() {
  return (
    <div className="mb-8">
      <div className="mb-6">
        <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-2">
          Need expert help?
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight mb-2">
          Skip the trial-and-error.
        </h2>
        <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-2xl">
          Want a 30-year developer to build, fix, or maintain your app? Pick the option that fits.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {SERVICES.map((s) => {
          const Icon = s.icon;
          const accent = accentMap[s.accent];
          return (
            <Link
              key={s.title}
              to={s.href}
              className="group flex flex-col bg-[#161b22] border border-gray-800 hover:border-gray-700 rounded-xl p-5 transition-all hover:-translate-y-0.5"
            >
              <div className={`w-10 h-10 rounded-lg border flex items-center justify-center mb-3 ${accent.iconBg}`}>
                <Icon className={`w-5 h-5 ${accent.iconColor}`} />
              </div>
              <h3 className="text-base font-bold text-white mb-1.5">{s.title}</h3>
              <p className="text-xs text-gray-400 mb-4 flex-1 leading-relaxed">{s.desc}</p>
              <span
                className={`inline-flex items-center justify-center gap-2 w-full h-10 rounded-lg text-xs font-semibold text-white transition-colors ${accent.btn}`}
              >
                {s.cta}
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}