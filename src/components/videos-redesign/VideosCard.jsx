import React from "react";
import { Play, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function VideosCard({ video, getYouTubeThumbnail, onPlay }) {
  return (
    <a
      href={video.youtube_url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onPlay(video, "grid")}
      className="group flex flex-col"
    >
      <div className="relative rounded-xl overflow-hidden mb-3 bg-black border border-gray-800 group-hover:border-red-500/50 transition-all group-hover:-translate-y-0.5">
        <img
          src={video.cover_image || getYouTubeThumbnail(video.youtube_url)}
          alt={video.title}
          loading="lazy"
          className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shadow-xl shadow-red-600/50">
            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
          </div>
        </div>

        {/* Category */}
        {video.category && (
          <span className="absolute top-3 left-3 text-[10px] font-semibold text-red-400 bg-black/70 backdrop-blur-sm border border-red-500/30 px-2 py-0.5 rounded uppercase tracking-wider">
            {video.category}
          </span>
        )}
      </div>

      <h3 className="text-sm md:text-base font-bold text-white group-hover:text-red-400 transition-colors line-clamp-2 mb-2 leading-snug">
        {video.title}
      </h3>
      <div className="flex items-center gap-1.5 text-xs text-gray-500">
        <Clock className="w-3 h-3" />
        <span>{formatDistanceToNow(new Date(video.created_date), { addSuffix: true })}</span>
      </div>
    </a>
  );
}