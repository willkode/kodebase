import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Map, FileCode, Search, BookOpen, Brain, Layers } from "lucide-react";

const tools = [
  { icon: Map, name: "MVP Mapper", desc: "Plan your entire app architecture before writing a single line of code.", page: "MVPMapper", color: "text-blue-400", border: "border-blue-500/20", bg: "bg-blue-500/5", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/09cd516fd_generated_image.png" },
  { icon: FileCode, name: "Code Review", desc: "AI-powered code analysis to catch bugs, security issues, and anti-patterns.", page: "CodeReview", color: "text-emerald-400", border: "border-emerald-500/20", bg: "bg-emerald-500/5", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/a6709cd56_generated_image.png" },
  { icon: Search, name: "Prompt Analyzer", desc: "Break down and optimize your AI prompts for better Base44 agent output.", page: "PromptAnalyzer", color: "text-amber-400", border: "border-amber-500/20", bg: "bg-amber-500/5", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/16f1422c0_generated_image.png" },
  { icon: Brain, name: "Prompt Engine", desc: "Generate production-ready prompts tailored to your app's requirements.", page: "PromptEngine", color: "text-purple-400", border: "border-purple-500/20", bg: "bg-purple-500/5", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/f4ae4403a_generated_image.png" },
  { icon: BookOpen, name: "API Library", desc: "Browse ready-made API prompt templates for common Base44 integrations.", page: "APILibrary", color: "text-pink-400", border: "border-pink-500/20", bg: "bg-pink-500/5", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/a47aff01b_generated_image.png" },
  { icon: Layers, name: "Resources", desc: "Guides, tutorials, and reference material for every Base44 builder.", page: "Resources", color: "text-cyan-400", border: "border-cyan-500/20", bg: "bg-cyan-500/5", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/4e96eec32_generated_image.png" },
];

export default function ToolsShowcase() {
  return (
    <section className="py-20 bg-[#0a0e17] border-t border-white/5">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="text-3xl sm:text-4xl font-black uppercase mb-3"
            style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
          >
            <span className="text-white">Builder </span>
            <span className="text-red-500">Tools</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-lg mx-auto">
            Everything you need to plan, build, secure, and optimize your Base44 apps.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((tool, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link to={createPageUrl(tool.page)}>
                <div className={`group bg-[#111827] border ${tool.border} rounded-xl h-full hover:bg-[#151d2e] transition-all cursor-pointer relative overflow-hidden`}>
                  {tool.image && (
                    <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0a0e17]">
                      <img
                        src={tool.image}
                        alt={tool.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111827] to-transparent" />
                    </div>
                  )}
                  <span className="absolute top-3 right-3 text-xs font-bold text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-full z-10">FREE</span>
                  <div className="p-6">
                    <div className={`w-10 h-10 rounded-lg ${tool.bg} flex items-center justify-center mb-4`}>
                      <tool.icon className={`w-5 h-5 ${tool.color}`} />
                    </div>
                    <h3 className="text-white font-bold text-base mb-2 group-hover:text-red-400 transition-colors">{tool.name}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{tool.desc}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}