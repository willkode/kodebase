import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Rocket, Bug, BookOpen, BarChart3, Wand2, Shield, ScanSearch, ArrowRight } from "lucide-react";
import { createPageUrl } from "@/utils";

const CATEGORIES = [
  {
    name: "Plan & Build",
    description: "From idea to shipped code.",
    tools: [
      {
        icon: Rocket,
        title: "MVP Studio",
        desc: "AI-powered control center for mapping ideas, generating tasks, and reviewing code.",
        tier: "Pro",
        cta: "Learn More",
        path: createPageUrl("MVPStudioLP"),
        image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/231b60337_generated_image.png",
      },
      {
        icon: Bug,
        title: "Code Review",
        desc: "Connect GitHub. Get instant AI-powered code reviews — security, performance, architecture.",
        tier: "Free",
        cta: "Learn More",
        path: createPageUrl("CodeQualityReviewerLP"),
        image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/9161d508b_generated_image.png",
      },
    ],
  },
  {
    name: "Optimize Prompts",
    description: "Better prompts. Better AI output.",
    tools: [
      {
        icon: BookOpen,
        title: "API Library",
        desc: "500+ ready-to-use API integration prompts. Battle-tested templates, not boilerplate.",
        tier: "Free",
        cta: "Learn More",
        path: createPageUrl("APILibraryLP"),
        image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/bb97f24a5_generated_image.png",
      },
      {
        icon: BarChart3,
        title: "Prompt Analyzer",
        desc: "Score your prompts across 8 quality dimensions. Get actionable suggestions instantly.",
        tier: "Free",
        cta: "Learn More",
        path: createPageUrl("PromptAnalyzerLP"),
        image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/584f7f6aa_generated_image.png",
      },
      {
        icon: Wand2,
        title: "Prompt Engine",
        desc: "Generate context-rich prompts for ChatGPT, Claude, or any AI coding assistant.",
        tier: "Free",
        cta: "Learn More",
        path: createPageUrl("PromptGeneratorLP"),
        image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/2b7a644f1_generated_image.png",
      },
    ],
  },
  {
    name: "Secure & Monitor",
    description: "Ship with confidence.",
    tools: [
      {
        icon: Shield,
        title: "KodeAudit",
        desc: "Scan for RLS misconfigurations, code vulnerabilities, and security gaps. Get fix prompts.",
        tier: "Free",
        cta: "Run Audit",
        path: "/kodeaudit",
        image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/e31f86d27_generated_image.png",
      },
      {
        icon: ScanSearch,
        title: "Sentinel",
        desc: "Real-time security monitoring. Watch for abuse, role escalation, and suspicious activity.",
        tier: "Free",
        cta: "Learn More",
        path: createPageUrl("Sentinel"),
        image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/416bc7533_generated_image.png",
      },
    ],
  },
];

const TierBadge = ({ tier }) => {
  if (tier === "Free") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-green-500/15 border border-green-500/30">
        <span className="w-1 h-1 bg-green-400 rounded-full" />
        <span className="text-[10px] font-bold text-green-300 tracking-wide uppercase">Free</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30">
      <span className="text-[10px] font-bold text-red-300 tracking-wide uppercase">Pro</span>
    </span>
  );
};

export default function ToolsGrid() {
  return (
    <section className="border-b border-gray-800/50" id="tools-grid">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="max-w-2xl mb-14">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-4">
            Full Toolkit
          </div>
          <h2 className="font-tools text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-4">
            Every tool, organized.
          </h2>
          <p className="font-tools text-lg text-gray-400 leading-relaxed">
            Pick by category. Most builders start with KodeAudit or Code Review.
          </p>
        </div>

        <div className="space-y-12">
          {CATEGORIES.map((cat) => (
            <div key={cat.name}>
              <div className="flex items-baseline justify-between gap-4 mb-5 pb-3 border-b border-gray-800/60">
                <div>
                  <h3 className="font-tools text-xl md:text-2xl font-bold text-white">{cat.name}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">{cat.description}</p>
                </div>
                <span className="text-xs text-gray-600 font-mono shrink-0">
                  {cat.tools.length} {cat.tools.length === 1 ? "tool" : "tools"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {cat.tools.map((t, i) => {
                  const Icon = t.icon;
                  return (
                    <motion.div
                      key={t.title}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.25, delay: i * 0.04, ease: "easeOut" }}
                    >
                      <Link
                        to={t.path}
                        className="group block h-full rounded-2xl bg-[#161b22] border border-gray-800 hover:border-red-500/40 transition-all duration-200 overflow-hidden hover:-translate-y-1"
                      >
                        {/* Feature image */}
                        <div className="relative aspect-[16/9] overflow-hidden bg-[#0a0e17]">
                          <img
                            src={t.image}
                            alt={t.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] via-transparent to-transparent" />
                          <div className="absolute top-3 right-3">
                            <TierBadge tier={t.tier} />
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-6">
                          {/* Header — icon + title side by side */}
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-red-500/10 group-hover:border-red-500/30 transition-colors">
                              <Icon className="w-4.5 h-4.5 text-gray-300 group-hover:text-red-400 transition-colors" style={{ width: 18, height: 18 }} />
                            </div>
                            <h4 className="font-tools text-lg font-bold text-white">{t.title}</h4>
                          </div>

                          <p className="text-sm text-gray-400 leading-relaxed mb-5">{t.desc}</p>

                          <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-400 group-hover:gap-2.5 transition-all">
                            {t.cta}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}