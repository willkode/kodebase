import React from "react";
import { Link } from "react-router-dom";
import { Star, Copy, Check, Calendar, ArrowRight } from "lucide-react";

const formatDate = (dateStr) => {
  if (!dateStr) return null;
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

export default function PLPromptCard({ prompt, isNewest, copiedId, onCopy }) {
  return (
    <Link
      to={`/prompts/${prompt.slug}`}
      className="group flex flex-col bg-[#161b22] border border-gray-800 hover:border-red-500/50 rounded-2xl overflow-hidden transition-all hover:-translate-y-0.5"
    >
      {prompt.featured_image && (
        <div className="relative aspect-[16/9] overflow-hidden bg-black">
          <img
            src={prompt.featured_image}
            alt={prompt.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute top-3 left-3 flex gap-1.5">
            {isNewest && (
              <span className="text-[10px] font-bold uppercase bg-green-500 text-white px-2 py-1 rounded-full tracking-widest">
                New
              </span>
            )}
            {prompt.featured && !isNewest && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase bg-yellow-500 text-gray-900 px-2 py-1 rounded-full tracking-widest">
                <Star className="w-2.5 h-2.5" fill="currentColor" />
                Featured
              </span>
            )}
          </div>
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3 mb-3">
          <span className="text-[11px] font-semibold text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-1 rounded-md uppercase tracking-wider">
            {prompt.category}
          </span>
          <button
            onClick={(e) => onCopy(e, prompt)}
            className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white px-2 py-1 rounded-md hover:bg-white/5 transition-colors shrink-0"
            aria-label="Copy prompt"
          >
            {copiedId === prompt.id ? (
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

        <h3 className="text-base md:text-lg font-bold text-white group-hover:text-red-400 transition-colors leading-snug mb-2 line-clamp-2">
          {prompt.title}
        </h3>
        <p className="text-sm text-gray-400 leading-relaxed line-clamp-3 mb-4">
          {prompt.description}
        </p>

        {prompt.published && (
          <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-4">
            <Calendar className="w-3 h-3" />
            {formatDate(prompt.published)}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-800/60">
          <div className="flex flex-wrap gap-1.5">
            {prompt.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[10px] text-gray-500 bg-white/5 border border-gray-800 px-1.5 py-0.5 rounded"
              >
                #{tag}
              </span>
            ))}
          </div>
          <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-red-400 group-hover:translate-x-0.5 transition-all shrink-0" />
        </div>
      </div>
    </Link>
  );
}