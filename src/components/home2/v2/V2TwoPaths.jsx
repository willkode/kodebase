import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Wrench, Check } from "lucide-react";

const PATHS = [
  {
    color: "from-blue-500 to-cyan-500",
    accent: "text-cyan-400",
    border: "hover:border-cyan-500/40",
    icon: GraduationCap,
    eyebrow: "Path 1 — Free",
    title: "Learn to build it yourself",
    body: "Free tools, prompt libraries, video tutorials, and a community of vibe coders shipping real apps.",
    bullets: [
      "Free tools (MVP Mapper, Code Review, Prompt Analyzer)",
      "Curated prompt library by a 30-year dev",
      "Live streams + tutorials on YouTube",
      "Active community of builders",
    ],
    cta: "Browse Free Tools",
    href: "/Tools",
  },
  {
    color: "from-red-500 to-orange-500",
    accent: "text-red-400",
    border: "hover:border-red-500/40",
    icon: Wrench,
    eyebrow: "Path 2 — Done For You",
    title: "Hire me to build, fix, or audit",
    body: "Skip the learning curve. I'll build your MVP, fix your broken app, or audit it for security holes.",
    bullets: [
      "Kode Sessions — 1-on-1 expert help",
      "ER Service — emergency app rescue",
      "Security Audit + Fix — full review",
      "Hire Me — custom builds, end-to-end",
    ],
    cta: "See Services & Pricing",
    href: "/services",
  },
];

export default function V2TwoPaths() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <div className="text-xs font-semibold text-gray-500 tracking-widest uppercase mb-4">
            Two ways forward
          </div>
          <h2 className="font-h2v2 text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-5">
            Pick your path.
          </h2>
          <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
            Whether you want to learn or you want it done — there's a clear next step.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6">
          {PATHS.map((path) => {
            const Icon = path.icon;
            return (
              <div
                key={path.title}
                className={`group relative overflow-hidden rounded-2xl bg-[#161b22] border border-gray-800 ${path.border} transition-all duration-200 hover:-translate-y-1`}
              >
                <div className={`h-1 bg-gradient-to-r ${path.color}`} />
                <div className="p-7 md:p-9">
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${path.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className={`text-xs font-bold ${path.accent} tracking-widest uppercase`}>
                      {path.eyebrow}
                    </span>
                  </div>

                  <h3 className="font-h2v2 text-2xl md:text-3xl font-bold text-white tracking-tight mb-4 leading-tight">
                    {path.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-7">{path.body}</p>

                  <ul className="space-y-3 mb-8">
                    {path.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm text-gray-300">
                        <Check className={`w-4 h-4 ${path.accent} shrink-0 mt-0.5`} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to={path.href}>
                    <button className="group/btn inline-flex items-center gap-2 px-5 h-11 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-lg border border-white/15 hover:border-white/30 transition-all">
                      {path.cta}
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}