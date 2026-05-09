import React from "react";
import { BookOpen, ArrowDown } from "lucide-react";

export default function ResourcesHero({ totalCount, onBrowse }) {
  return (
    <section className="relative overflow-hidden border-b border-gray-800/50">
      {/* Background accents — match app theme */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-6 py-20 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-7 rounded-full bg-red-500/10 border border-red-500/30">
            <BookOpen className="w-3.5 h-3.5 text-red-400" />
            <span className="text-xs font-semibold text-red-300 tracking-wide uppercase">
              {totalCount}+ Articles · Free to Read
            </span>
          </div>

          {/* H1 */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[0.98] tracking-tight mb-6">
            Guides, tutorials,
            <br />
            <span className="bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
              and real lessons.
            </span>
          </h1>

          {/* Sub */}
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-9 leading-relaxed">
            Articles by Will Kode covering AI-assisted development, prompt engineering, app launches, and the lessons learned from shipping 130+ apps.
          </p>

          {/* CTA */}
          <button
            onClick={onBrowse}
            className="group inline-flex items-center justify-center gap-2 px-7 h-14 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/30 hover:shadow-red-600/50"
          >
            Browse all articles
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}