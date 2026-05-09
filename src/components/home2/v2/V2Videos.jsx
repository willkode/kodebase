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

export default function V2Videos() {
  const { data: videos = [] } = useQuery({
    queryKey: ['home2-videos'],
    queryFn: () => base44.entities.Video.filter({ status: 'published' }, '-created_date', 3),
    staleTime: 5 * 60 * 1000,
  });

  if (videos.length === 0) return null;

  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-4">
              Latest Videos
            </div>
            <h2 className="font-h2v2 text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-5">
              Watch and learn.
            </h2>
            <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
              Live builds, tutorials, and breakdowns from the channel.
            </p>
          </div>
          <Link to="/Videos" className="hidden md:inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-semibold text-sm">
            View all videos
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {videos.map((video) => {
            const ytId = getYouTubeId(video.youtube_url);
            const thumb = video.cover_image || (ytId ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg` : null);
            return (
              <a
                key={video.id}
                href={video.youtube_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl bg-[#161b22] border border-gray-800 hover:border-red-500/40 transition-all duration-200 overflow-hidden hover:-translate-y-1"
              >
                <div className="relative aspect-video overflow-hidden bg-black">
                  {thumb && (
                    <img
                      src={thumb}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/50 group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 text-white ml-0.5" fill="currentColor" />
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  {video.category && (
                    <div className="text-[10px] font-bold text-red-400 tracking-widest uppercase mb-2">
                      {video.category}
                    </div>
                  )}
                  <h3 className="font-h2v2 text-base font-bold text-white leading-tight line-clamp-2">
                    {video.title}
                  </h3>
                </div>
              </a>
            );
          })}
        </div>

        <div className="mt-10 md:hidden text-center">
          <Link to="/Videos" className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-semibold text-sm">
            View all videos
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}