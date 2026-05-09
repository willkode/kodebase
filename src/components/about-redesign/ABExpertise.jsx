import React from "react";
import { motion } from "framer-motion";
import { Bot, Code, Cloud, ShieldCheck } from "lucide-react";

const PILLARS = [
  {
    icon: Bot,
    title: "AI & Automation",
    desc: "Base44 agents, prompt systems, retrieval, and AI-assisted workflows that actually ship.",
    items: ["Base44 agents", "Prompt engineering", "Task orchestration", "Internal AI tools"],
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/6e330d91a_generated_image.png",
  },
  {
    icon: Code,
    title: "Full-Stack Development",
    desc: "End-to-end apps with TypeScript, Node, Deno, Python, and clean APIs.",
    items: ["TS / JavaScript", "Node / Deno", "Python", "REST APIs · Stripe"],
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/16b9805c6_generated_image.png",
  },
  {
    icon: Cloud,
    title: "Cloud & Edge",
    desc: "Serverless deployments, edge functions, schedulers, and webhooks at scale.",
    items: ["Cloudflare Workers", "D1 / KV / R2", "Serverless functions", "Cron · webhooks"],
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/d017961b4_generated_image.png",
  },
  {
    icon: ShieldCheck,
    title: "Infrastructure & Security",
    desc: "The unsexy work that keeps your app online — locked down, monitored, recoverable.",
    items: ["Linux / Windows", "IAM / RBAC", "SSL / firewalls", "Backups · monitoring"],
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/8a85ad173_generated_image.png",
  },
];

export default function ABExpertise() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            What I do
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            Four pillars. One developer.
          </h2>
          <p className="text-gray-400 mt-3 text-base leading-relaxed">
            I'm a generalist with deep specialties. Here's where I'm strongest.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.16), ease: "easeOut" }}
                className="group bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-xl overflow-hidden transition-all hover:-translate-y-0.5"
              >
                {/* Featured image */}
                <div className="relative aspect-[16/9] overflow-hidden bg-[#0d1117]">
                  <img
                    src={p.image}
                    alt={`${p.title} illustration`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] via-[#161b22]/30 to-transparent pointer-events-none" />
                </div>

                {/* Content */}
                <div className="p-6 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-red-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-white font-bold text-base mb-1.5">{p.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-3">{p.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.items.map((it) => (
                        <span
                          key={it}
                          className="text-[11px] text-gray-300 bg-white/5 border border-gray-700/60 rounded-full px-2.5 py-1"
                        >
                          {it}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}