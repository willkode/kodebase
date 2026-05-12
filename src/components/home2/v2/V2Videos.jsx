import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Play, ArrowRight } from "lucide-react";
import { base44 } from "@/api/base44Client";

const getYouTubeId = (url) => {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/);
  return match ? match[1] : null;
};

const getThumb = (video) => {
  const ytId = getYouTubeId(video.youtube_url);
  return video.cover_image || (ytId ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg` : null);
};

export default function V2Videos() {
  const { data: videos = [] } = useQuery({
    queryKey: ['home2-videos-v2'],
    queryFn: () => base44.entities.Video.filter({ status: 'published' }, '-created_date', 4),
    staleTime: 5 * 60 * 1000
  });

  if (videos.length === 0) return null;

  const [featured, ...rest] = videos;
  const sideVideos = rest.slice(0, 3);

  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-4">
              Watch me work
            </div>
            <h2 className="font-h2v2 text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-5">
              How I solve real Base44 problems.
            </h2>
            <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
              Live builds, security teardowns, and architecture deep-dives — see how a senior developer actually thinks through this stuff.
            </p>
          </div>
          <Link to="/Videos" className="hidden md:inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-semibold text-sm">
            View all videos
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 lg:items-stretch">
          {/* LEFT — Featured (most recent) */}
          <a
            href={featured.youtube_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-2xl bg-[#161b22] border border-gray-800 hover:border-red-500/40 transition-all duration-200 overflow-hidden hover:-translate-y-1 h-full">
            
            <div className="relative aspect-video overflow-hidden bg-black shrink-0">
              {getThumb(featured) &&
              <img
                src={getThumb(featured)}
                alt={featured.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

              }
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-bold tracking-widest uppercase">
                <span className="w-1.5 h-1.5 bg-white rounded-full" />
                Latest
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/50 group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 text-white ml-0.5" fill="currentColor" />
                </div>
              </div>
            </div>
            <div className="flex-1 flex flex-col px-6 py-12">
              {featured.category &&
              <div className="text-[10px] font-bold text-red-400 tracking-widest uppercase mb-2">
                  {featured.category}
                </div>
              }
              <h3 className="font-h2v2 text-xl md:text-2xl font-bold text-white leading-tight line-clamp-2 mb-3">
                {featured.title}
              </h3>
              <div className="mt-auto pt-3 inline-flex items-center gap-2 text-red-400 group-hover:text-red-300 text-sm font-semibold">
                <Play className="w-4 h-4" fill="currentColor" />
                Watch now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </a>

          {/* RIGHT — Stacked list (matches left column height) */}
          <div className="flex flex-col gap-4 lg:gap-5 lg:h-full">
            {sideVideos.map((video) => {
              const thumb = getThumb(video);
              return (
                <a
                  key={video.id}
                  href={video.youtube_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex gap-4 rounded-2xl bg-[#161b22] border border-gray-800 hover:border-red-500/40 transition-all duration-200 overflow-hidden hover:-translate-y-0.5 lg:flex-1 lg:min-h-0">
                  
                  <div className="relative w-44 sm:w-56 lg:w-[42%] aspect-video shrink-0 overflow-hidden bg-black lg:aspect-auto lg:h-full">
                    {thumb &&
                    <img
                      src={thumb}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                    }
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-11 h-11 rounded-full bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/50 group-hover:scale-110 transition-transform">
                        <Play className="w-4 h-4 text-white ml-0.5" fill="currentColor" />
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 py-4 pr-5 min-w-0 flex flex-col justify-center">
                    {video.category &&
                    <div className="text-[10px] font-bold text-red-400 tracking-widest uppercase mb-2">
                        {video.category}
                      </div>
                    }
                    <h3 className="font-h2v2 text-sm sm:text-base font-bold text-white leading-snug line-clamp-3">
                      {video.title}
                    </h3>
                  </div>
                </a>);

            })}
          </div>
        </div>

        <div className="mt-10 md:hidden text-center">
          <Link to="/Videos" className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-semibold text-sm">
            View all videos
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>);

}