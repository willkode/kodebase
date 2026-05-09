import React from "react";
import { Link } from "react-router-dom";
import { Clock, ArrowRight } from "lucide-react";

export default function ResourcesPostCard({ post, postUrl }) {
  return (
    <Link
      to={postUrl}
      onClick={() => window.scrollTo(0, 0)}
      className="group flex flex-col bg-[#161b22] border border-gray-800 hover:border-red-500/50 rounded-2xl overflow-hidden transition-all hover:-translate-y-0.5"
    >
      <div className="relative aspect-video overflow-hidden bg-black">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <span className="absolute top-3 left-3 text-[11px] font-semibold text-red-400 bg-black/70 backdrop-blur-sm border border-red-500/30 px-2.5 py-1 rounded-md uppercase tracking-wider">
          {post.category}
        </span>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-base md:text-lg font-bold text-white group-hover:text-red-400 transition-colors leading-snug mb-2 line-clamp-2">
          {post.title}
        </h3>
        <p className="text-sm text-gray-400 leading-relaxed line-clamp-2 mb-5">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-800/60">
          <div className="flex items-center gap-x-3 text-xs text-gray-500">
            <span>{post.date}</span>
            <span className="w-1 h-1 rounded-full bg-gray-700" />
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {post.readTime}
            </span>
          </div>
          <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-red-400 group-hover:translate-x-0.5 transition-all shrink-0" />
        </div>
      </div>
    </Link>
  );
}