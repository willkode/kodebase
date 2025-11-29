import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Play, Eye, Bookmark, Video } from "lucide-react";

// Helper to extract YouTube video ID
const getYouTubeId = (url) => {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s]+)/);
  return match ? match[1] : null;
};

export default function FeaturedStreams() {
  const { data: videos = [] } = useQuery({
    queryKey: ['videos-home'],
    queryFn: () => base44.entities.Video.filter({ status: 'published' }, '-created_date', 6),
    initialData: [],
  });

  // If no videos, don't render section
  if (videos.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#0f1923] py-16 lg:py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-red-400 text-sm font-medium mb-3">
              <span className="w-8 h-[2px] bg-red-400"></span>
              LIVE & REPLAYS
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Featured Streams
            </h2>
          </div>
          <Link to={createPageUrl('Videos')} className="hidden md:flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors font-medium">
            View All
            <Video className="w-5 h-5" />
          </Link>
        </div>

        {/* Videos Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div 
              key={stream.id}
              className="group relative rounded-2xl overflow-hidden bg-[#1a2332] border border-gray-800/50 hover:border-red-500/50 transition-all cursor-pointer"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video">
                <img 
                  src={stream.thumbnail}
                  alt={stream.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a2332] via-transparent to-transparent opacity-60"></div>
                
                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-16 h-16 bg-red-500/90 hover:bg-red-500 rounded-full flex items-center justify-center shadow-xl shadow-red-500/30">
                    <Play className="w-6 h-6 text-white fill-white ml-1" />
                  </button>
                </div>
                
                {/* Live badge */}
                {stream.isLive && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                    LIVE
                  </div>
                )}
                
                {/* Viewers */}
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white text-sm px-3 py-1 rounded-full flex items-center gap-1.5">
                  <Eye className="w-4 h-4" />
                  {stream.viewers}
                </div>

                {/* YouTube badge */}
                {stream.hasYouTube && (
                  <div className="absolute bottom-4 right-4 bg-[#FF0000] text-white p-2 rounded-lg">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </div>
                )}
              </div>
              
              {/* Content */}
              <div className="p-5">
                <div className="flex items-start gap-3">
                  <img 
                    src={stream.avatar}
                    alt={stream.streamer}
                    className="w-10 h-10 rounded-full border-2 border-red-500/50 object-cover bg-gray-800"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-white truncate group-hover:text-red-400 transition-colors">
                      {stream.title}
                    </h3>
                    <p className="text-sm text-gray-400">{stream.streamer}</p>
                    <p className="text-xs text-gray-500 mt-1">{stream.topic}</p>
                  </div>
                  <button className="text-gray-500 hover:text-red-400 transition-colors">
                    <Bookmark className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}