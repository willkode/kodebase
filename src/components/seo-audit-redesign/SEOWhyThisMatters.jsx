import React from "react";
import { ArrowRight } from "lucide-react";

const SIGNALS = [
  "What each page is about",
  "Which page is the main version",
  "How pages connect to each other",
  "Which pages should be indexed",
  "Which pages should not be indexed",
  "How fast and usable the site is",
  "What content should appear in search and social previews",
];

export default function SEOWhyThisMatters() {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[820px] mx-auto px-6 py-16 md:py-20">
        <div className="mb-8">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            Why this matters
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-4">
            Most site owners think SEO means keywords.
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            That's only part of it. Search engines need to understand:
          </p>
        </div>

        <ul className="space-y-2.5 mb-8">
          {SIGNALS.map((signal) => (
            <li
              key={signal}
              className="flex items-start gap-3 bg-[#161b22] border border-gray-800 rounded-lg px-4 py-3"
            >
              <ArrowRight className="w-4 h-4 text-red-400 shrink-0 mt-1" />
              <span className="text-gray-200 text-sm md:text-base">{signal}</span>
            </li>
          ))}
        </ul>

        <div className="space-y-5 text-gray-300 text-base md:text-lg leading-relaxed">
          <p>
            If those signals are missing, messy, or duplicated, your site can look unfinished to search engines even if it looks good to users.
          </p>
          <p className="text-gray-400 text-sm md:text-base border-l-2 border-red-500/40 pl-4 italic">
            For JavaScript-heavy apps, Google provides specific guidance for making sure content, links, metadata, and structured data can be processed correctly. That matters for Base44 apps because they are often built as client-rendered web apps.
          </p>
        </div>
      </div>
    </section>
  );
}