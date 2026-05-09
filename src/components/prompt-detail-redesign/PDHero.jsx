import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Star, Tag } from "lucide-react";

export default function PDHero({ prompt }) {
  const hasImage = !!prompt.featured_image;

  return (
    <section className="relative overflow-hidden border-b border-gray-800/50">
      {hasImage && (
        <>
          <img
            src={prompt.featured_image}
            alt={prompt.title}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e17]/60 via-[#0a0e17]/85 to-[#0a0e17]" />
        </>
      )}

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-6 pt-10 pb-14 md:pt-12 md:pb-20">
        <Link
          to="/PromptLibrary"
          className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors mb-7 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to Prompt Library
        </Link>

        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 mb-5">
            {prompt.category && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-red-300 bg-red-500/10 border border-red-500/30 px-2.5 py-1 rounded-full">
                <Tag className="w-3 h-3" />
                {prompt.category}
              </span>
            )}
            {prompt.featured && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-yellow-300 bg-yellow-500/10 border border-yellow-500/30 px-2.5 py-1 rounded-full">
                <Star className="w-3 h-3" />
                Featured
              </span>
            )}
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.05] tracking-tight mb-5">
            {prompt.title}
          </h1>

          {prompt.description && (
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl">
              {prompt.description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}