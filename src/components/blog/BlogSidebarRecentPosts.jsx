import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Clock } from "lucide-react";

/**
 * Sidebar — 3 most recent published posts, excluding the current one.
 * Uses the same URL pattern as Resources page.
 */
function buildPostUrl(post) {
  const cat = (post.categories?.[0] || 'guides')
    .toLowerCase()
    .replace(/\s+&\s+/g, '-and-')
    .replace(/\s+/g, '-');
  return `/resources/${cat}/${post.slug}`;
}

export default function BlogSidebarRecentPosts({ currentSlug }) {
  const { data: posts = [], isLoading } = useQuery({
    queryKey: ['blogRecentSidebar'],
    queryFn: () => base44.entities.BlogPost.filter({ status: 'published' }, '-created_date', 10),
  });

  const recent = posts
    .filter(p => p.slug && p.slug !== currentSlug)
    .slice(0, 3);

  if (isLoading || recent.length === 0) return null;

  return (
    <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
      <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-4">
        Recent Articles
      </p>
      <div className="space-y-4">
        {recent.map(post => (
          <Link
            key={post.id}
            to={buildPostUrl(post)}
            className="group flex gap-3 items-start"
          >
            {post.featured_image ? (
              <img
                src={post.featured_image}
                alt={post.title}
                className="w-16 h-16 rounded-lg object-cover border border-gray-800 shrink-0 group-hover:border-red-500/50 transition-colors"
              />
            ) : (
              <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-red-600/20 to-orange-600/10 border border-gray-800 shrink-0" />
            )}
            <div className="flex-1 min-w-0">
              <h5 className="text-white text-sm font-semibold leading-snug line-clamp-2 group-hover:text-red-400 transition-colors">
                {post.title}
              </h5>
              {post.read_time && (
                <div className="flex items-center gap-1 text-gray-500 text-[11px] mt-1.5">
                  <Clock className="w-3 h-3" />
                  {post.read_time}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}