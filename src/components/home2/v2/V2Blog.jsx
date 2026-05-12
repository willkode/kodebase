import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { base44 } from "@/api/base44Client";

export default function V2Blog() {
  const { data: posts = [] } = useQuery({
    queryKey: ['home2-blog'],
    queryFn: () => base44.entities.BlogPost.filter({ status: 'published' }, '-created_date', 3),
    staleTime: 5 * 60 * 1000,
  });

  if (posts.length === 0) return null;

  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-4">
              From the Blog
            </div>
            <h2 className="font-h2v2 text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-5">
              Senior-level field notes.
            </h2>
            <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
              Architecture, security, AI workflows, and shipping playbooks — drawn from 20+ years of production work.
            </p>
          </div>
          <Link to="/Resources" className="hidden md:inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-semibold text-sm">
            Read all articles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {posts.map((post) => {
            const slug = post.slug || post.id;
            const category = (post.categories && post.categories[0]) || 'Article';
            const href = `/resources/${encodeURIComponent(category.toLowerCase())}/${slug}`;
            return (
              <Link
                key={post.id}
                to={href}
                className="group block rounded-2xl bg-[#161b22] border border-gray-800 hover:border-red-500/40 transition-all duration-200 overflow-hidden hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-black">
                  {post.featured_image ? (
                    <img
                      src={post.featured_image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-red-900/40 via-black to-orange-900/40" />
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[10px] font-bold text-red-400 tracking-widest uppercase">
                      {category}
                    </span>
                    {post.read_time && (
                      <span className="text-xs text-gray-500">{post.read_time}</span>
                    )}
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-h2v2 text-lg font-bold text-white leading-tight line-clamp-3 flex-1">
                      {post.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-red-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 md:hidden text-center">
          <Link to="/Resources" className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-semibold text-sm">
            Read all articles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}