import React from "react";
import { Search } from "lucide-react";

export default function ResourcesFilters({
  search,
  setSearch,
  activeCategory,
  setActiveCategory,
  categories,
  categoryCounts,
  resultsCount,
}) {
  const visibleCategories = categories.filter(
    (cat) => cat === "All" || (categoryCounts[cat] || 0) > 0
  );

  return (
    <div className="space-y-5">
      {/* Search */}
      <div className="relative max-w-xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input
          type="text"
          placeholder="Search articles by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#161b22] border border-gray-800 hover:border-gray-700 rounded-xl pl-11 pr-4 h-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500/60 focus:ring-2 focus:ring-red-500/20 transition-colors"
        />
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2">
        {visibleCategories.map((cat) => {
          const active = activeCategory === cat;
          const count = categoryCounts[cat] || 0;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`inline-flex items-center gap-2 px-4 h-9 rounded-full text-xs font-semibold transition-all border ${
                active
                  ? "bg-red-600 text-white border-red-500 shadow-md shadow-red-600/30"
                  : "bg-[#161b22] text-gray-300 border-gray-800 hover:border-gray-600 hover:text-white"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-md ${
                  active ? "bg-white/20 text-white" : "bg-white/5 text-gray-500"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-xs text-gray-500">
        {resultsCount} article{resultsCount !== 1 ? "s" : ""} found
      </p>
    </div>
  );
}