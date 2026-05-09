import React from "react";

export default function PDTags({ tags = [] }) {
  if (!tags || tags.length === 0) return null;
  return (
    <div className="pt-6 border-t border-gray-800/70">
      <div className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-3">Tags</div>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs text-gray-400 bg-[#161b22] border border-gray-800 px-3 py-1.5 rounded-full hover:border-gray-700 hover:text-gray-300 transition-colors"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}