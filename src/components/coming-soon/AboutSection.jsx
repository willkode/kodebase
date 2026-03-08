import React from "react";
import { motion } from "framer-motion";

const PHOTO_URL =
  "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/1939ee83c_Gemini_Generated_Image_7at8du7at8du7at8.png";

const badges = [
  { icon: "🚀", label: "Growth & SEO" },
  { icon: "◇", label: "Full-Stack Dev" },
  { icon: "🤖", label: "AI & Automation" },
  { icon: "🔴", label: "Infrastructure" },
  { icon: "🔥", label: "Base44 Partner" },
];

const skills = [
  {
    title: "Infrastructure & Security",
    desc: "Linux/Windows, DNS, firewalls, SSL/TLS, IAM/RBAC, backups, monitoring",
  },
  {
    title: "AI & Automation",
    desc: "Base44 agents, prompts, retrieval, task orchestration, internal tools",
  },
  {
    title: "Cloud & Edge",
    desc: "Cloudflare Workers/D1/KV/R2, serverless functions, cron, webhooks",
  },
  {
    title: "Software",
    desc: "JavaScript/TypeScript, Node/Deno, Python, REST APIs, Stripe/Paddle, PostgreSQL",
  },
];

export default function AboutSection() {
  return (
    <section className="w-full max-w-[1190px] mx-auto px-6 sm:px-8 py-16 sm:py-24">
      {/* Section label */}
      <motion.div
        className="flex items-center gap-3 mb-10"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="w-8 h-[2px] bg-red-500" />
        <span className="text-xs sm:text-sm uppercase tracking-[0.25em] text-red-400 font-semibold">
          About Will Kode
        </span>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
        {/* Left — Photo + Badges */}
        <motion.div
          className="w-full lg:w-[42%] flex-shrink-0"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="relative">
            {/* Corner accents */}
            <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-red-500/50" />
            <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-red-500/50" />

            <img
              src={PHOTO_URL}
              alt="Will Kode"
              className="w-full aspect-[4/3] object-cover object-top rounded-sm"
            />
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mt-5">
            {badges.map((b) => (
              <span
                key={b.label}
                className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] sm:text-xs font-medium text-gray-300 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm"
              >
                <span className="text-sm">{b.icon}</span>
                {b.label}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right — Bio + Skills */}
        <motion.div
          className="flex-1 min-w-0"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {/* Title */}
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-black leading-tight text-white"
            style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
          >
            Senior IT & AI Leader
            <br />
            <span className="text-red-500">
              Base44 Partner & Moderator
            </span>
          </h2>

          {/* Bio paragraphs */}
          <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-gray-300">
            30+ years running servers, networks, and software projects from
            planning to production. Built and led teams, owned uptime and
            security, and delivered full-stack apps and automation.
          </p>
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-gray-300">
            The last 3 years focused on AI workflows and Base44: partner,
            trusted moderator, and builder of AI-assisted apps including
            agents, automations, client portals, payments, and edge
            deployments. Founding Base44 Ambassador.
          </p>

          {/* Core Skills — Terminal */}
          <div className="mt-8 rounded-lg overflow-hidden border border-white/10">
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-2.5 bg-[#111827]">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-red-400/50" />
              <span className="w-3 h-3 rounded-full bg-red-300/30" />
              <span className="ml-2 text-[11px] text-gray-500 font-mono">core_skills.sh</span>
            </div>
            {/* Terminal body */}
            <div className="bg-[#0a0e1a] px-5 py-4 font-mono text-[13px] leading-relaxed space-y-3">
              {skills.map((s) => (
                <div key={s.title}>
                  <p className="text-red-400">
                    <span className="text-red-500/60">❯</span> {s.title}
                  </p>
                  <p className="text-gray-400 pl-4 text-xs sm:text-[13px]">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Impact line */}
          <p className="mt-6 text-sm sm:text-[15px] text-gray-300 leading-relaxed">
            Track record of measurable impact:{" "}
            <span className="font-bold text-white">
              high-availability systems, faster delivery, and improved
              conversion.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}