import React from "react";
import { Play, User, ArrowRight, Star, ExternalLink } from "lucide-react";

export default function VideosFeatured({ featured, sideVideos, getYouTubeThumbnail, onPlay }) {
  if (!featured) return null;

  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="mb-10">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            Featured
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            Start here.
          </h2>
        </div>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6">
          {/* Featured Video */}
          <a
            href={featured.youtube_url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onPlay(featured, "featured")}
            className="group relative rounded-2xl overflow-hidden bg-[#161b22] border border-gray-800 hover:border-red-500/50 transition-all hover:-translate-y-0.5"
          >
            <div className="relative aspect-video bg-black overflow-hidden">
              <img
                src={featured.cover_image || getYouTubeThumbnail(featured.youtube_url)}
                alt={featured.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              {/* Featured badge */}
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-yellow-500 text-gray-900 text-[10px] font-bold tracking-widest uppercase">
                <Star className="w-3 h-3" fill="currentColor" />
                Featured
              </span>

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-red-600 group-hover:bg-red-500 transition-colors flex items-center justify-center shadow-2xl shadow-red-600/50">
                  <Play className="w-7 h-7 md:w-8 md:h-8 text-white fill-white ml-1" />
                </div>
              </div>
            </div>

            <div className="p-6 md:p-7">
              {featured.category && (
                <span className="inline-block text-[11px] font-semibold text-red-400 bg-red-500/10 border border-red-500/20 px-2.5 py-1 rounded-md uppercase tracking-wider mb-4">
                  {featured.category}
                </span>
              )}
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white group-hover:text-red-400 transition-colors leading-tight mb-4 line-clamp-2">
                {featured.title}
              </h3>
              <div className="flex items-center gap-x-4 gap-y-2 text-sm text-gray-500">
                <span className="inline-flex items-center gap-1.5 text-gray-300 font-medium">
                  <User className="w-3.5 h-3.5" />
                  Will Kode
                </span>
                {featured.tags && featured.tags.length > 0 && (
                  <>
                    <span className="w-1 h-1 rounded-full bg-gray-700" />
                    <span className="text-red-400">{featured.tags[0]}</span>
                  </>
                )}
              </div>
            </div>
          </a>

          {/* Side videos */}
          <div className="flex flex-col gap-3">
            {sideVideos.map((video) => {
              const thumb = video.cover_image || getYouTubeThumbnail(video.youtube_url);
              return (
                <a
                  key={video.id}
                  href={video.youtube_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onPlay(video, "side_list")}
                  className="group flex gap-4 bg-[#161b22] rounded-xl border border-gray-800 hover:border-red-500/50 transition-all overflow-hidden flex-1 min-h-[120px]"
                >
                  <div className="relative w-40 md:w-44 flex-shrink-0 bg-black overflow-hidden">
                    <img
                      src={thumb}
                      alt={video.title}
                      loading="lazy"
                      className="w-full h-full object-cover aspect-video group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 transition-colors">
                      <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 py-3 pr-3 flex flex-col justify-center min-w-0">
                    {video.category && (
                      <span className="inline-block text-[10px] font-semibold text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded uppercase tracking-wider mb-2 w-fit">
                        {video.category}
                      </span>
                    )}
                    <h4 className="text-sm font-bold text-white group-hover:text-red-400 transition-colors line-clamp-2 mb-1.5 leading-snug">
                      {video.title}
                    </h4>
                    <div className="text-xs text-gray-500">Will Kode</div>
                  </div>

                  <div className="flex items-center pr-3 shrink-0">
                    <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-red-400 transition-colors" />
                  </div>
                </a>
              );
            })}
            {sideVideos.length === 0 && (
              <div className="flex-1 flex items-center justify-center text-gray-600 text-sm bg-[#161b22] border border-dashed border-gray-800 rounded-xl">
                More videos coming soon
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}