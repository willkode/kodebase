import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Play, ArrowRight, ArrowUpRight } from "lucide-react";
import { base44 } from "@/api/base44Client";

const getYouTubeId = (url) => {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/);
  return m ? m[1] : null;
};
const getThumb = (v) => {
  const id = getYouTubeId(v.youtube_url);
  return v.cover_image || (id ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg` : null);
};

export default function H3LatestDrops() {
  const { data: videos = [] } = useQuery({
    queryKey: ["h3-videos"],
    queryFn: () => base44.entities.Video.filter({ status: "published" }, "-created_date", 1),
    staleTime: 5 * 60 * 1000,
  });
  const { data: posts = [] } = useQuery({
    queryKey: ["h3-blog"],
    queryFn: () => base44.entities.BlogPost.filter({ status: "published" }, "-created_date", 3),
    staleTime: 5 * 60 * 1000,
  });

  if (videos.length === 0 && posts.length === 0) return null;

  const featured = videos[0];

  return (
    <section className="relative border-b border-cyan-500/20 bg-[#070912]">
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.2)_50%)] bg-[length:100%_3px] opacity-30" />
      <div className="relative max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-fuchsia-400 mb-4 flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-fuchsia-500 rounded-full animate-pulse" />
              LATEST_DROPS
            </div>
            <h2 className="font-h3 text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.05] mb-5">
              Fresh content.
              <br />
              <span className="text-slate-500">Straight from the lab.</span>
            </h2>
          </div>
          <div className="flex gap-2">
            <Link to="/Videos" className="font-mono text-[11px] tracking-[0.2em] uppercase text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1.5">
              VIDEOS <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <span className="text-cyan-500/30">/</span>
            <Link to="/Resources" className="font-mono text-[11px] tracking-[0.2em] uppercase text-fuchsia-300 hover:text-fuchsia-200 inline-flex items-center gap-1.5">
              BLOG <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-5">
          {/* LEFT — featured video */}
          {featured && (
            <a
              href={featured.youtube_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-[#0a0e17] border border-cyan-500/20 hover:border-cyan-400/70 transition-all overflow-hidden hover:-translate-y-1"
              style={{ clipPath: "polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px))" }}
            >
              <div className="relative aspect-video overflow-hidden bg-black">
                {getThumb(featured) && (
                  <img src={getThumb(featured)} alt={featured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 bg-cyan-400 font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-black">
                  <span className="w-1.5 h-1.5 bg-black rounded-full animate-pulse" />
                  LIVE_DROP
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-16 h-16 bg-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform"
                    style={{
                      clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
                      boxShadow: "0 0 40px rgba(0,240,255,0.7)",
                    }}
                  >
                    <Play className="w-5 h-5 text-black ml-0.5" fill="currentColor" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                {featured.category && (
                  <div className="font-mono text-[10px] font-bold text-cyan-400 tracking-[0.3em] uppercase mb-2">
                    {featured.category}
                  </div>
                )}
                <h3 className="font-h3 text-xl md:text-2xl font-bold text-white leading-tight line-clamp-2">
                  {featured.title}
                </h3>
              </div>
            </a>
          )}

          {/* RIGHT — blog stack */}
          <div className="flex flex-col gap-4 lg:h-full">
            {posts.map((post) => {
              const slug = post.slug || post.id;
              const cat = (post.categories && post.categories[0]) || "Article";
              const href = `/resources/${encodeURIComponent(cat.toLowerCase())}/${slug}`;
              return (
                <Link
                  key={post.id}
                  to={href}
                  className="group flex gap-4 bg-[#0a0e17] border border-fuchsia-500/20 hover:border-fuchsia-400/70 transition-all overflow-hidden hover:-translate-y-0.5 lg:flex-1 lg:min-h-0"
                  style={{ clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))" }}
                >
                  <div className="relative w-44 sm:w-56 lg:w-[42%] shrink-0 overflow-hidden bg-black lg:h-full">
                    {post.featured_image ? (
                      <img src={post.featured_image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-fuchsia-900/40 via-black to-cyan-900/40" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <div className="flex-1 py-4 pr-5 min-w-0 flex flex-col justify-center">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-mono text-[10px] font-bold text-fuchsia-400 tracking-[0.3em] uppercase">
                        {cat}
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-fuchsia-400/60 group-hover:text-fuchsia-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                    <h3 className="font-h3 text-sm sm:text-base font-bold text-white leading-snug line-clamp-3">
                      {post.title}
                    </h3>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}