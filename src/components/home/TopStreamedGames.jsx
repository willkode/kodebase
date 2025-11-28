import React from 'react';
import { ChevronRight, Play, Clock } from "lucide-react";

const videos = [
  {
    id: 1,
    title: "Build a Dashboard with AI",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=400&fit=crop",
    duration: "45:32",
    views: "12.4K",
    category: "Project Build",
    color: "from-purple-500 to-pink-500"
  },
  {
    id: 2,
    title: "Prompt Engineering 101",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=300&h=400&fit=crop",
    duration: "28:15",
    views: "8.9K",
    category: "Fundamentals",
    color: "from-cyan-500 to-blue-500"
  },
  {
    id: 3,
    title: "Full SaaS in 2 Hours",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=400&fit=crop",
    duration: "2:12:45",
    views: "23.1K",
    category: "Live Build",
    color: "from-green-500 to-emerald-500"
  },
  {
    id: 4,
    title: "AI Tools Comparison",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=300&h=400&fit=crop",
    duration: "35:20",
    views: "6.2K",
    category: "Reviews",
    color: "from-orange-500 to-amber-500"
  },
  {
    id: 5,
    title: "Debug Like a Pro",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&h=400&fit=crop",
    duration: "22:18",
    views: "4.8K",
    category: "Tips & Tricks",
    color: "from-red-500 to-pink-500"
  }
];

export default function TopStreamedGames() {
  return (
    <section className="bg-[#0a0e17] py-16 lg:py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-purple-400 text-sm font-medium mb-3">
              <span className="w-8 h-[2px] bg-purple-400"></span>
              LATEST CONTENT
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Recent Videos
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors font-medium">
            View All Videos
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {videos.map((video) => (
            <div 
              key={video.id}
              className="group relative rounded-xl overflow-hidden bg-[#1a2332] border border-gray-800/50 hover:border-purple-500/50 transition-all hover:scale-105 hover:shadow-xl hover:shadow-purple-500/10 cursor-pointer"
            >
              <div className="aspect-[3/4] relative">
                <img 
                  src={video.image}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${video.color} opacity-0 group-hover:opacity-30 transition-opacity`}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-transparent to-transparent"></div>
                
                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-14 h-14 bg-purple-600/90 rounded-full flex items-center justify-center">
                    <Play className="w-6 h-6 text-white fill-white ml-1" />
                  </div>
                </div>
                
                {/* Duration badge */}
                <div className="absolute top-3 right-3 bg-black/70 text-white text-xs font-medium px-2 py-1 rounded flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {video.duration}
                </div>
                
                {/* Category badge */}
                <div className="absolute top-3 left-3 bg-purple-600/90 text-white text-xs font-bold px-2 py-1 rounded">
                  {video.category}
                </div>
              </div>
              
              {/* Content */}
              <div className="p-4">
                <h3 className="font-bold text-white mb-2 group-hover:text-purple-400 transition-colors line-clamp-2">
                  {video.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>{video.views} views</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile view all */}
        <button className="md:hidden w-full mt-6 flex items-center justify-center gap-2 text-purple-400 hover:text-purple-300 transition-colors font-medium py-3 border border-purple-500/30 rounded-lg">
          View All Videos
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}