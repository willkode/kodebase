import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, ChevronRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROMPTS } from "@/lib/promptData";

export default function LatestPromptsRedesigned() {
  const latest = useMemo(() => {
    return [...PROMPTS]
      .filter((p) => p.published)
      .sort((a, b) => new Date(b.published) - new Date(a.published))
      .slice(0, 4);
  }, []);

  if (latest.length === 0) return null;

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  return (
    <section className="relative py-20 bg-[#0d1117] overflow-hidden">
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-10 right-20 w-96 h-96 bg-rose-500/5 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 relative">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-600/20 border border-red-500/30 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white">Latest Prompts</h2>
              <p className="text-sm text-gray-400 mt-1">Fresh expert prompts from the Prompt Library</p>
            </div>
          </div>
          <Link
            to="/PromptLibrary"
            className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-red-300 hover:text-white transition-colors px-4 py-2 rounded-lg border border-red-500/30 bg-red-500/5 hover:bg-red-500/15 hover:border-red-500/50 whitespace-nowrap"
          >
            View All Prompts <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {latest.map((p) => (
            <Link
              key={p.id}
              to={`/prompts/${p.slug}`}
              className="bg-[#1a2332] rounded-xl overflow-hidden border border-gray-800 hover:border-red-500/40 transition-colors group block flex flex-col"
            >
              {p.featured_image && (
                <div className="h-40 overflow-hidden">
                  <img
                    src={p.featured_image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-xs font-medium text-red-400 bg-red-500/10 px-2 py-1 rounded self-start mb-2">
                  {p.category}
                </span>
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-red-400 transition-colors line-clamp-2">
                  {p.title}
                </h3>
                <p className="text-sm text-gray-400 mb-3 line-clamp-3 flex-1">{p.description}</p>
                {p.published && (
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3">
                    <Calendar className="w-3 h-3" />
                    {formatDate(p.published)}
                  </div>
                )}
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs text-gray-500">View Prompt</span>
                  <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-red-400 transition-colors" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}