import React from 'react';
import { Play, Eye, Bookmark } from "lucide-react";

const streams = [
  {
    id: 1,
    title: "Building a CRM from Scratch",
    streamer: "Will Kode",
    avatar: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/3ecc6b06a_wk.png",
    thumbnail: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&h=340&fit=crop",
    viewers: "2.1K",
    topic: "Full Stack Development",
    isLive: true
  },
  {
    id: 2,
    title: "Past Streams & Replays",
    streamer: "KodeBase",
    avatar: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/3ecc6b06a_wk.png",
    thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=340&fit=crop",
    viewers: "45K+",
    topic: "Archive",
    isLive: false,
    featured: true
  },
  {
    id: 3,
    title: "@WillKode on YouTube",
    streamer: "Will Kode",
    avatar: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/3ecc6b06a_wk.png",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=340&fit=crop",
    viewers: "15K",
    topic: "Subscribe",
    isLive: false,
    hasYouTube: true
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
            LIVE & REPLAYS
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
                    className="w-10 h-10 rounded-full border-2 border-pink-500/50 object-cover bg-gray-800"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-white truncate group-hover:text-pink-400 transition-colors">
                      {stream.title}
                    </h3>
                    <p className="text-sm text-gray-400">{stream.streamer}</p>
                    <p className="text-xs text-gray-500 mt-1">{stream.topic}</p>
                  </div>
                  <button className="text-gray-500 hover:text-pink-400 transition-colors">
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