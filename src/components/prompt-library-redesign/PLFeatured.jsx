import React from "react";
import { Link } from "react-router-dom";
import { Star, Copy, Check, Calendar, ArrowRight } from "lucide-react";

const formatDate = (dateStr) => {
  if (!dateStr) return null;
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

export default function PLFeatured({ hero, side, copiedId, onCopy }) {
  if (!hero) return null;

  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="flex items-end justify-between mb-10 gap-6">
          <div>
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
              Featured
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
              Hand-picked by Will.
            </h2>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-5">
          {/* Hero featured */}
          <Link
            to={`/prompts/${hero.slug}`}
            className="group block bg-[#161b22] border border-gray-800 hover:border-red-500/50 rounded-2xl overflow-hidden transition-all hover:-translate-y-0.5 flex flex-col"
          >
            {hero.featured_image && (
              <div className="relative aspect-[16/9] overflow-hidden bg-black">
                <img
                  src={hero.featured_image}
                  alt={hero.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-yellow-500 text-gray-900 text-[10px] font-bold tracking-widest uppercase">
                  <Star className="w-3 h-3" fill="currentColor" />
                  Featured
                </span>
              </div>
            )}
            <div className="p-6 md:p-7 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className="text-[11px] font-semibold text-red-400 bg-red-500/10 border border-red-500/20 px-2.5 py-1 rounded-md uppercase tracking-wider">
                  {hero.category}
                </span>
                <button
                  onClick={(e) => onCopy(e, hero)}
                  className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white px-2.5 py-1.5 rounded-md hover:bg-white/5 transition-colors"
                  aria-label="Copy prompt"
                >
                  {copiedId === hero.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span className="text-green-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-red-400 transition-colors leading-tight mb-3">
                {hero.title}
              </h3>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed line-clamp-3 mb-4">
                {hero.description}
              </p>
              {hero.published && (
                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-4">
                  <Calendar className="w-3 h-3" />
                  {formatDate(hero.published)}
                </div>
              )}
              <div className="mt-auto flex items-center justify-between pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {hero.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] text-gray-500 bg-white/5 border border-gray-800 px-2 py-0.5 rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-red-400 group-hover:text-red-300 transition-colors">
                  View
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>
          </Link>

          {/* Side featured */}
          <div className="grid grid-cols-1 gap-5 lg:h-full">
            {side.map((p) => (
              <Link
                key={p.id}
                to={`/prompts/${p.slug}`}
                className="group flex gap-4 bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-2xl overflow-hidden transition-all hover:-translate-y-0.5 lg:flex-1 lg:min-h-0"
              >
                {p.featured_image && (
                  <div className="relative w-36 sm:w-44 lg:w-[40%] shrink-0 overflow-hidden bg-black">
                    <img
                      src={p.featured_image}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="flex-1 py-4 pr-5 min-w-0 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-yellow-500 text-gray-900 text-[9px] font-bold tracking-widest uppercase">
                      <Star className="w-2.5 h-2.5" fill="currentColor" />
                      Featured
                    </span>
                    <span className="text-[10px] font-semibold text-red-400 bg-red-500/10 px-1.5 py-0.5 rounded uppercase tracking-wider">
                      {p.category}
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-red-400 transition-colors leading-snug line-clamp-3">
                    {p.title}
                  </h4>
                  {p.published && (
                    <div className="flex items-center gap-1 text-[11px] text-gray-500 mt-2">
                      <Calendar className="w-3 h-3" />
                      {formatDate(p.published)}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}