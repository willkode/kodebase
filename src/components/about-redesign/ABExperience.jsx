import React from "react";
import { motion } from "framer-motion";
import { ChevronRight, GraduationCap } from "lucide-react";

const TIMELINE = [
  {
    period: "2022 — Present",
    role: "Base44 Expert · OG Partner · Founding Ambassador",
    company: "Base44",
    outcome:
      "Top 3 OG Partner. Founding Ambassador. Trusted Discord & Reddit Moderator. Featured by Base44 across socials and newsletter. Direct access to the dev team. 10–12 hrs/day supporting the community.",
  },
  {
    period: "2021 — 2025",
    role: "Freelance Contractor",
    company: "Multiple Clients",
    outcome:
      "Saltmine, Expel, Indie Ridge, Chemboys, Sente Labs, mbanc, and more. Production work across stacks.",
  },
  {
    period: "2020 — 2022",
    role: "Senior Search Specialist",
    company: "Charles River Interactive",
    outcome:
      "Enterprise sites: IDG, PCWorld, Macworld. Technical audits and Core Web Vitals improvements.",
  },
  {
    period: "2015 — 2020",
    role: "Senior Marketing Manager",
    company: "Velocity Restorations",
    outcome:
      "Scaled revenue from $8M to $60M+. Built the marketing function and analytics stack from scratch.",
  },
];

const WINS = [
  "Built multi-tenant client portals with AI agent helpers",
  "Deployed edge APIs and schedulers on Cloudflare Workers",
  "Implemented centralized error tracing and debug tooling",
  "Led enterprise SEO improvements increasing traffic & conversions",
  "Founder projects: KodeBase, VibeSpaces, Zasks",
];

export default function ABExperience() {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1000px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            Career
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            Where I've been.
          </h2>
        </div>

        {/* Timeline */}
        <div className="space-y-3 mb-10">
          {TIMELINE.map((t, i) => (
            <motion.div
              key={t.role}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.16), ease: "easeOut" }}
              className="bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-xl p-5 md:p-6 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-2">
                <div>
                  <h3 className="text-white font-bold text-base md:text-lg">{t.role}</h3>
                  <div className="text-sm text-gray-400 mt-0.5">{t.company}</div>
                </div>
                <span className="text-xs font-mono text-red-400 uppercase tracking-wider whitespace-nowrap">
                  {t.period}
                </span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mt-2">{t.outcome}</p>
            </motion.div>
          ))}
        </div>

        {/* Notable wins */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="bg-[#161b22] border border-red-500/20 rounded-xl p-6 md:p-7 mb-6"
        >
          <h3 className="text-white font-bold text-base mb-4">Notable wins</h3>
          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
            {WINS.map((w) => (
              <div key={w} className="flex items-start gap-2 text-sm text-gray-300">
                <ChevronRight className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <span>{w}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="bg-[#161b22] border border-gray-800 rounded-xl p-6 md:p-7"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <h3 className="text-white font-bold text-base mb-1.5">Education & Community</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-2">
                BA, University of West Florida · Advanced Competitive Strategy (LMU) · Inspiring
                Leadership (CWRU) · Exploratory Data Analysis (JHU)
              </p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Base44 OG Partner (top 3 signups), Founding Ambassador, and Trusted Moderator on Discord & Reddit. Featured by Base44. Direct access to the Base44 development team — mentoring builders, publishing templates and prompts, and supporting production use cases 10–12 hours a day.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}