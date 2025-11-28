import React from 'react';
import { Play, ChevronRight, Code, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RetroGamesSection() {
  return (
    <section className="bg-[#0f1923] py-16 lg:py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Video Player */}
          <div className="relative group">
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-red-900/30 to-rose-900/30 border border-red-500/20">
              <img 
                src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop"
                alt="Vibe Coding"
                className="w-full aspect-video object-cover opacity-80"
              />
              {/* Play overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 bg-red-600/90 hover:bg-red-600 rounded-full flex items-center justify-center transition-all group-hover:scale-110 shadow-2xl shadow-red-500/50">
                  <Play className="w-8 h-8 text-white fill-white ml-1" />
                </button>
              </div>
              {/* Progress bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-800">
                <div className="h-full w-1/3 bg-gradient-to-r from-red-500 to-rose-500"></div>
              </div>
            </div>
            
            {/* Decorative corner elements */}
            <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-red-400"></div>
            <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-rose-400"></div>
          </div>
          
          {/* Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-red-400 text-sm font-medium">
              <span className="w-8 h-[2px] bg-red-400"></span>
              ABOUT KODEBASE
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight pb-2">
              Master the Art of
              <span className="block bg-gradient-to-r from-red-400 to-rose-400 bg-clip-text text-transparent pb-1">
                Vibe Coding
              </span>
            </h2>
            
            <p className="text-gray-400 text-lg leading-relaxed">
              Learn to build amazing apps by vibing with AI. No more grinding through 
              documentation—let your creativity flow while AI handles the heavy lifting.
            </p>
            
            <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center">
                    <Code className="w-4 h-4 text-red-400" />
                  </div>
                  <span>Build full-stack apps with AI assistance</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-8 h-8 rounded-lg bg-rose-500/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-rose-400" />
                  </div>
                  <span>WebApps, Desktop Apps, Mobile Apps</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center">
                    <Code className="w-4 h-4 text-red-400" />
                  </div>
                  <span>Learn prompt engineering for developers</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-8 h-8 rounded-lg bg-rose-500/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-rose-400" />
                  </div>
                  <span>Learn marketing strategies to grow your app user base</span>
                </div>
              </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Button className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-5 rounded-lg font-semibold">
                Start Learning
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="ghost" className="text-gray-400 hover:text-white hover:bg-gray-800/50 px-6 py-5 rounded-lg">
                Watch Intro
              </Button>
            </div>
            
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-800 mt-8">
              <div>
                <div className="text-3xl font-bold text-red-400">100+</div>
                <div className="text-sm text-gray-500">Video Tutorials</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-rose-400">50+</div>
                <div className="text-sm text-gray-500">Project Guides</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-300">24/7</div>
                <div className="text-sm text-gray-500">Community</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}