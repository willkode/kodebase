import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export default function SEOFreeTools() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1200px] mx-auto px-6 py-14 md:py-16">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            Free resource
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight mb-2">
            Building a Base44 app? Start here.
          </h2>
          <p className="text-gray-400 text-sm md:text-base">
            Use this free SEO setup prompt before launch so your app doesn't ship with weak titles, missing descriptions, or generic social previews.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <a
            href="/prompts/base44-seo-setup-react-helmet-async"
            className="group flex items-center gap-4 bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-xl p-5 transition-all hover:-translate-y-0.5"
          >
            <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-red-400" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-bold text-sm mb-0.5">Free Base44 SEO Setup Prompt</h3>
              <p className="text-gray-400 text-xs">React Helmet Async + meta tag scaffolding</p>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-red-400 group-hover:translate-x-0.5 transition-all" />
          </a>
        </div>
      </div>
    </section>
  );
}