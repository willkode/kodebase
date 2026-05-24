import React from "react";

export default function SEOIntro() {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[820px] mx-auto px-6 py-16 md:py-20">
        <div className="mb-8">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            The problem
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            Base44 makes it easy to build and launch fast.
          </h2>
        </div>

        <div className="space-y-5 text-gray-300 text-base md:text-lg leading-relaxed">
          <p>
            But most Base44 apps are launched like software, not like search-ready websites.
          </p>
          <p>
            That means Google may not clearly understand your pages, your titles may be weak or duplicated, your internal links may be missing, your social previews may be broken, and your best pages may never get the visibility they deserve.
          </p>
          <p className="text-white font-semibold text-xl">
            I fix that.
          </p>
          <p>
            With 10+ years of SEO experience, I audit your Base44 app, identify what is holding it back, and either give you ready-to-paste correction prompts or fix the issues for you.
          </p>
          <p className="text-gray-400 text-sm md:text-base border-l-2 border-red-500/40 pl-4 italic">
            Google Search relies on crawling, indexing, and ranking systems, so if your pages are hard to crawl, unclear, slow, duplicated, or poorly structured, your visibility can suffer.
          </p>
        </div>
      </div>
    </section>
  );
}