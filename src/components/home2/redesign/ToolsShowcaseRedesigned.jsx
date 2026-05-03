import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Map, FileCode, Search, BookOpen, Brain, Layers, Wrench, ArrowRight } from "lucide-react";
import SectionHeader from "./SectionHeader";

const tools = [
  { icon: Map, name: "MVP Mapper", desc: "Plan your entire app architecture before writing a single line of code.", page: "MVPMapper", color: "blue", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/09cd516fd_generated_image.png" },
  { icon: FileCode, name: "Code Review", desc: "AI-powered code analysis to catch bugs, security issues, and anti-patterns.", page: "CodeReview", color: "emerald", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/a6709cd56_generated_image.png" },
  { icon: Search, name: "Prompt Analyzer", desc: "Break down and optimize your AI prompts for better Base44 agent output.", page: "PromptAnalyzer", color: "amber", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/16f1422c0_generated_image.png" },
  { icon: Brain, name: "Prompt Engine", desc: "Generate production-ready prompts tailored to your app's requirements.", page: "PromptEngine", color: "purple", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/f4ae4403a_generated_image.png" },
  { icon: BookOpen, name: "API Library", desc: "Browse ready-made API prompt templates for common Base44 integrations.", page: "APILibrary", color: "pink", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/a47aff01b_generated_image.png" },
  { icon: Layers, name: "Resources", desc: "Guides, tutorials, and reference material for every Base44 builder.", page: "Resources", color: "cyan", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/4e96eec32_generated_image.png" },
];

const colorMap = {
  blue: { icon: "text-blue-300", bg: "bg-blue-500/15", border: "border-blue-500/30" },
  emerald: { icon: "text-emerald-300", bg: "bg-emerald-500/15", border: "border-emerald-500/30" },
  amber: { icon: "text-amber-300", bg: "bg-amber-500/15", border: "border-amber-500/30" },
  purple: { icon: "text-purple-300", bg: "bg-purple-500/15", border: "border-purple-500/30" },
  pink: { icon: "text-pink-300", bg: "bg-pink-500/15", border: "border-pink-500/30" },
  cyan: { icon: "text-cyan-300", bg: "bg-cyan-500/15", border: "border-cyan-500/30" },
};

export default function ToolsShowcaseRedesigned() {
  return (
    <section className="relative py-20 lg:py-24 bg-slate-50 dark:bg-[#0d1117] border-t border-slate-200 dark:border-white/5 overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-red-600/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-rose-500/6 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader
          eyebrow={<><Wrench className="w-3 h-3" /> Free Builder Tools</>}
          titleStart="Builder"
          titleAccent="Tools"
          description="Everything you need to plan, build, secure, and optimize your Base44 apps."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((tool, i) => {
            const colors = colorMap[tool.color];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, delay: i * 0.07 }}
              >
                <Link to={createPageUrl(tool.page)}>
                  <div className={`group relative bg-white dark:bg-gradient-to-br dark:from-[#141b28] dark:to-[#0d121c] border ${colors.border} rounded-2xl h-full transition-all duration-300 cursor-pointer relative overflow-hidden hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40`}>
                    {tool.image && (
                      <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0a0e17]">
                        <img
                          src={tool.image}
                          alt={tool.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#141b28] via-[#141b28]/30 to-transparent" />

                        {/* Floating icon */}
                        <div className={`absolute bottom-3 left-4 w-12 h-12 rounded-xl ${colors.bg} backdrop-blur-md border ${colors.border} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform`}>
                          <tool.icon className={`w-5 h-5 ${colors.icon}`} />
                        </div>
                      </div>
                    )}

                    {/* FREE badge */}
                    <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider text-emerald-300 bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-0.5 rounded-full z-10 backdrop-blur-md shadow-lg">
                      FREE
                    </span>

                    <div className="p-6">
                      <h3 className="text-slate-900 dark:text-white font-bold text-lg mb-2 group-hover:text-red-700 dark:group-hover:text-red-200 transition-colors">
                        {tool.name}
                      </h3>
                      <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">{tool.desc}</p>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-300 group-hover:gap-3 transition-all">
                        Open Tool <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}