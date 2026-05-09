import React from "react";
import { Link } from "react-router-dom";
import { Clock, ArrowRight, Star } from "lucide-react";

export default function ResourcesFeatured({ post, postUrl }) {
  if (!post) return null;

  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="flex items-end justify-between mb-10 gap-6">
          <div>
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
              Featured
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
              The latest read.
            </h2>
          </div>
        </div>

        <Link
          to={postUrl}
          onClick={() => window.scrollTo(0, 0)}
          className="group grid lg:grid-cols-2 gap-0 bg-[#161b22] border border-gray-800 hover:border-red-500/50 rounded-2xl overflow-hidden transition-all hover:-translate-y-0.5"
        >
          <div className="relative aspect-video lg:aspect-auto overflow-hidden bg-black">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/20" />
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-yellow-500 text-gray-900 text-[10px] font-bold tracking-widest uppercase">
              <Star className="w-3 h-3" fill="currentColor" />
              Featured
            </span>
          </div>

          <div className="p-7 md:p-10 flex flex-col justify-center">
            <span className="text-[11px] font-semibold text-red-400 bg-red-500/10 border border-red-500/20 px-2.5 py-1 rounded-md uppercase tracking-wider w-fit mb-4">
              {post.category}
            </span>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white group-hover:text-red-400 transition-colors leading-tight mb-4">
              {post.title}
            </h3>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6 line-clamp-3">
              {post.excerpt}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500 mb-6">
              <span className="text-gray-300 font-medium">{post.author}</span>
              <span className="w-1 h-1 rounded-full bg-gray-700" />
              <span>{post.date}</span>
              <span className="w-1 h-1 rounded-full bg-gray-700" />
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-red-400 group-hover:text-red-300 transition-colors">
              Read article
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}