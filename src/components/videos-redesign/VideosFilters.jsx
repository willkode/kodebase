import React from "react";
import { Search } from "lucide-react";

export default function VideosFilters({
  search,
  setSearch,
  activeCategory,
  setActiveCategory,
  categories,
  resultsCount,
}) {
  return (
    <div className="space-y-5">
      {/* Search */}
      <div className="relative max-w-xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input
          type="text"
          placeholder="Search videos by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#161b22] border border-gray-800 hover:border-gray-700 rounded-xl pl-11 pr-4 h-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500/60 focus:ring-2 focus:ring-red-500/20 transition-colors"
        />
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`inline-flex items-center px-4 h-9 rounded-full text-xs font-semibold transition-all border ${
                active
                  ? "bg-red-600 text-white border-red-500 shadow-md shadow-red-600/30"
                  : "bg-[#161b22] text-gray-300 border-gray-800 hover:border-gray-600 hover:text-white"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <p className="text-xs text-gray-500">
        {resultsCount} video{resultsCount !== 1 ? "s" : ""} found
      </p>
    </div>
  );
}