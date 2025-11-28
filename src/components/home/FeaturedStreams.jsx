import React from 'react';
import { Play, Eye, Heart } from "lucide-react";

const streams = [
  {
    id: 1,
    title: "Epic Boss Battle Marathon",
    streamer: "ShadowNinja",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=340&fit=crop",
    viewers: "45.2K",
    game: "Dark Souls III",
    isLive: true
  },
  {
    id: 2,
    title: "All Stream Videos",
    streamer: "NekoMaGiX",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&h=340&fit=crop",
    viewers: "32.1K",
    game: "League of Legends",
    isLive: true,
    featured: true
  },
  {
    id: 3,
    title: "@NekoMaGiX",
    streamer: "NekoMaGiX",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=340&fit=crop",
    viewers: "28.9K",
    game: "Retro Games",
    isLive: false,
    hasTwitch: true
  }
];

export default function FeaturedStreams() {
  return (
    <section className="bg-[#0f1923] py-16 lg:py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 text-pink-400 text-sm font-medium mb-3">
            <span className="w-8 h-[2px] bg-pink-400"></span>
            WATCH NOW
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            Featured Streams
          </h2>
        </div>

        {/* Streams Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {streams.map((stream) => (
            <div 
              key={stream.id}
              className="group relative rounded-2xl overflow-hidden bg-[#1a2332] border border-gray-800/50 hover:border-pink-500/50 transition-all cursor-pointer"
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
                  <button className="w-16 h-16 bg-pink-500/90 hover:bg-pink-500 rounded-full flex items-center justify-center shadow-xl shadow-pink-500/30">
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

                {/* Twitch badge */}
                {stream.hasTwitch && (
                  <div className="absolute bottom-4 right-4 bg-[#9146FF] text-white p-2 rounded-lg">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/>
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
                    className="w-10 h-10 rounded-full border-2 border-pink-500/50"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-white truncate group-hover:text-pink-400 transition-colors">
                      {stream.title}
                    </h3>
                    <p className="text-sm text-gray-400">{stream.streamer}</p>
                    <p className="text-xs text-gray-500 mt-1">{stream.game}</p>
                  </div>
                  <button className="text-gray-500 hover:text-pink-400 transition-colors">
                    <Heart className="w-5 h-5" />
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