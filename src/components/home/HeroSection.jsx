import React from 'react';
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[600px] overflow-hidden bg-gradient-to-br from-[#0a0e17] via-[#0f1923] to-[#1a1f35]">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM3YzNhZWQiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRoLTJ2LTRoMnY0em0wLTZoLTJ2LTRoMnY0em0tNiA2aC0ydi00aDJ2NHptMC02aC0ydi00aDJ2NHoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>
      </div>
      
      {/* Glowing orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/30 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-[150px]"></div>
      <div className="absolute top-40 right-40 w-64 h-64 bg-pink-500/20 rounded-full blur-[100px]"></div>

      <div className="relative z-10 container mx-auto px-6 py-16 flex items-center min-h-[600px]">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-purple-600/20 border border-purple-500/30 rounded-full px-4 py-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-sm text-purple-300">Live Now</span>
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-black leading-none">
              <span className="text-white">Neko</span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
                MaGiX
              </span>
            </h1>
            
            <p className="text-gray-400 text-lg max-w-md leading-relaxed">
              Join me on my channel for epic adventures, 
              epic moments, and epic community vibes.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-lg shadow-purple-500/25 transition-all hover:shadow-purple-500/40">
                Watch Stream
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800/50 px-8 py-6 text-lg rounded-lg">
                Subscribe
              </Button>
            </div>
            
            {/* Stats */}
            <div className="flex gap-8 pt-6">
              <div>
                <div className="text-2xl font-bold text-white">2.4M</div>
                <div className="text-sm text-gray-500">Followers</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">890K</div>
                <div className="text-sm text-gray-500">Subscribers</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">15K</div>
                <div className="text-sm text-gray-500">Avg Viewers</div>
              </div>
            </div>
          </div>
          
          {/* Right content - Character */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Glow behind character */}
              <div className="absolute inset-0 bg-gradient-to-t from-purple-600/40 via-transparent to-transparent blur-3xl"></div>
              
              {/* Character image placeholder with stylized design */}
              <div className="relative w-[400px] h-[500px] flex items-end justify-center">
                <div className="absolute bottom-0 w-full h-3/4 bg-gradient-to-t from-cyan-500/20 to-transparent rounded-t-full"></div>
                <img 
                  src="https://images.unsplash.com/photo-1611457194403-d3f8c9ce5c8a?w=400&h=500&fit=crop" 
                  alt="Neko MaGiX"
                  className="relative z-10 w-full h-full object-cover rounded-2xl opacity-0"
                />
                {/* Stylized character representation */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-64 h-80 bg-gradient-to-b from-purple-900/50 to-pink-900/50 rounded-3xl border border-purple-500/30 backdrop-blur-sm flex items-center justify-center overflow-hidden">
                      <div className="text-center">
                        <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-pink-400 to-purple-600 flex items-center justify-center">
                          <span className="text-5xl">🎮</span>
                        </div>
                        <div className="text-purple-300 font-semibold">Streamer Avatar</div>
                      </div>
                      {/* Decorative elements */}
                      <div className="absolute top-4 right-4 w-3 h-3 bg-pink-500 rounded-full animate-pulse"></div>
                      <div className="absolute bottom-4 left-4 w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-300"></div>
                    </div>
                    {/* Pink accent bar */}
                    <div className="absolute -right-4 top-1/4 w-2 h-32 bg-gradient-to-b from-pink-500 to-pink-600 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0f1923] to-transparent"></div>
    </section>
  );
}