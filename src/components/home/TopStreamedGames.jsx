import React from 'react';
import { ChevronRight, Eye, Users } from "lucide-react";

const games = [
  {
    id: 1,
    title: "Valorant",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=400&fit=crop",
    viewers: "234K",
    channels: "12.4K",
    color: "from-red-500 to-orange-500"
  },
  {
    id: 2,
    title: "Minecraft",
    image: "https://images.unsplash.com/photo-1587573089734-09cb69c0f2b4?w=300&h=400&fit=crop",
    viewers: "189K",
    channels: "8.9K",
    color: "from-green-500 to-emerald-500"
  },
  {
    id: 3,
    title: "Fortnite",
    image: "https://images.unsplash.com/photo-1589241062272-c0a000072dfa?w=300&h=400&fit=crop",
    viewers: "156K",
    channels: "7.2K",
    color: "from-blue-500 to-purple-500"
  },
  {
    id: 4,
    title: "League of Legends",
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=300&h=400&fit=crop",
    viewers: "142K",
    channels: "6.8K",
    color: "from-yellow-500 to-amber-500"
  },
  {
    id: 5,
    title: "GTA V",
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b2b0f?w=300&h=400&fit=crop",
    viewers: "98K",
    channels: "4.5K",
    color: "from-purple-500 to-pink-500"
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
              TRENDING NOW
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Top Streamed Games
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors font-medium">
            View All Games
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {games.map((game) => (
            <div 
              key={game.id}
              className="group relative rounded-xl overflow-hidden bg-[#1a2332] border border-gray-800/50 hover:border-purple-500/50 transition-all hover:scale-105 hover:shadow-xl hover:shadow-purple-500/10 cursor-pointer"
            >
              <div className="aspect-[3/4] relative">
                <img 
                  src={game.image}
                  alt={game.title}
                  className="w-full h-full object-cover"
                />
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${game.color} opacity-0 group-hover:opacity-30 transition-opacity`}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-transparent to-transparent"></div>
                
                {/* Live badge */}
                <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                  LIVE
                </div>
              </div>
              
              {/* Content */}
              <div className="p-4">
                <h3 className="font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {game.title}
                </h3>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {game.viewers}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {game.channels}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile view all */}
        <button className="md:hidden w-full mt-6 flex items-center justify-center gap-2 text-purple-400 hover:text-purple-300 transition-colors font-medium py-3 border border-purple-500/30 rounded-lg">
          View All Games
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}