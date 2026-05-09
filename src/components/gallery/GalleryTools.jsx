import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Map, SearchCode, Sparkles, Terminal, BookOpen, Shield, ArrowRight, ArrowUpRight } from "lucide-react";
import { GALLERY_IMAGES } from "./GalleryImages";

const TOOLS = [
  { name: "MVP Mapper", desc: "Plan your app architecture", href: "/MVPMapper", icon: Map, accent: "text-blue-300" },
  { name: "Code Review", desc: "AI-powered code analysis", href: "/CodeReview", icon: SearchCode, accent: "text-red-300" },
  { name: "Prompt Analyzer", desc: "Optimize your prompts", href: "/PromptAnalyzer", icon: Sparkles, accent: "text-purple-300" },
  { name: "Prompt Engine", desc: "Generate & manage prompts", href: "/PromptEngine", icon: Terminal, accent: "text-cyan-300" },
  { name: "API Library", desc: "Ready-to-use API prompts", href: "/APILibrary", icon: BookOpen, accent: "text-orange-300" },
  { name: "KodeAudit", desc: "AI security & code auditor", href: "/kodeaudit", icon: Shield, accent: "text-green-300" },
];

export default function GalleryTools() {
  return (
    <section className="relative w-full bg-black overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 opacity-25"
      >
        <img src={GALLERY_IMAGES.toolsBg} alt="" className="w-full h-full object-cover" />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />

      <div className="relative max-w-[1300px] mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-20 max-w-2xl mx-auto"
        >
          <div className="text-[10px] font-light tracking-[0.4em] text-white/60 uppercase mb-6">
            Chapter — The Free Toolkit
          </div>
          <h2 className="font-gallery text-5xl md:text-7xl font-light text-white leading-[0.95] tracking-tight mb-6">
            Build
            <br />
            <span className="italic font-extralight text-white/80">on the house.</span>
          </h2>
          <p className="font-gallery text-base md:text-lg text-white/60 leading-relaxed font-light mt-6">
            Six tools. Zero cost. All forged for vibe coders.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {TOOLS.map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: (idx % 3) * 0.1 }}
              >
                <Link to={tool.href}>
                  <div className="group relative overflow-hidden rounded-2xl bg-white/[0.02] backdrop-blur-sm border border-white/10 hover:border-white/30 transition-all duration-500 p-8 md:p-10 h-full">
                    <div className="flex items-start justify-between mb-8">
                      <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                        <Icon className={`w-5 h-5 ${tool.accent}`} />
                      </div>
                      <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="font-gallery text-2xl md:text-3xl font-light text-white tracking-tight mb-2">
                      {tool.name}
                    </h3>
                    <p className="font-gallery text-sm text-white/60 leading-relaxed font-light">
                      {tool.desc}
                    </p>

                    <div className="mt-6 text-[10px] font-light tracking-[0.3em] text-white/40 uppercase">
                      Free · Open Access
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <Link to="/Tools">
            <button className="group inline-flex items-center gap-3 px-8 h-13 py-4 border border-white/20 hover:border-white/60 text-white/90 hover:text-white rounded-full transition-all">
              Explore all tools
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}