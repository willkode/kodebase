import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { ChevronRight, Code, TrendingUp, Bot, Target, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const expertise = [
  { icon: TrendingUp, label: "Marketing Strategy" },
  { icon: Code, label: "Full-Stack Dev" },
  { icon: Bot, label: "AI Integration" },
  { icon: Target, label: "CRO Optimization" },
  { icon: Rocket, label: "SaaS Building" }
];

export default function RetroGamesSection() {
  return (
    <section className="bg-[#0f1923] py-16 lg:py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-red-900/30 to-rose-900/30 border border-red-500/20">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/1939ee83c_Gemini_Generated_Image_7at8du7at8du7at8.png"
                alt="Will Kode"
                className="w-full aspect-square object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-transparent to-transparent"></div>
            </div>
            
            {/* Decorative corner elements */}
            <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-red-400"></div>
            <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-rose-400"></div>

            {/* Expertise badges */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex flex-wrap gap-2">
                {expertise.map((item, index) => (
                  <div 
                    key={index}
                    className="bg-[#0a0e17]/90 backdrop-blur-sm border border-gray-700 rounded-full px-3 py-1.5 flex items-center gap-2"
                  >
                    <item.icon className="w-3 h-3 text-red-400" />
                    <span className="text-xs text-gray-300">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-red-400 text-sm font-medium">
              <span className="w-8 h-[2px] bg-red-400"></span>
              ABOUT KODEBASE
            </div>
            
            <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
              30 Years in Development.
              <span className="block text-red-400">16 Years in Marketing.</span>
            </h2>
            
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                I started as a heavy full-stack developer, building web apps, desktop apps, and managing servers long before "full-stack" was a trendy title.
              </p>
              
              <p>
                That mix — <span className="text-white font-semibold">deep technical skill + deep marketing experience</span> — is what shaped the creator I am today.
              </p>
            </div>

            <div className="bg-gradient-to-r from-red-500/10 to-rose-500/10 border border-red-500/30 rounded-xl p-5">
              <p className="text-sm text-white font-medium mb-3">Now I help creators, founders, and teams:</p>
              <div className="grid grid-cols-1 gap-2">
                {[
                  "Build Desktop, Web and Mobile Apps",
                  "Develop Marketing Strategies that Work",
                  "Teach others, because its a passion"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-gray-300 text-sm">
                    <ChevronRight className="w-4 h-4 text-red-400 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to={createPageUrl('About')}>
                <Button className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-5 rounded-lg font-semibold">
                  Learn More
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to={createPageUrl('HireMe')}>
                <Button variant="ghost" className="text-gray-400 hover:text-white hover:bg-gray-800/50 px-6 py-5 rounded-lg">
                  Hire Me
                </Button>
              </Link>
            </div>
            
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-8 border-t border-gray-800 mt-8">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-red-400">30+</div>
                <div className="text-xs sm:text-sm text-gray-500">Years Dev</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-rose-400">16+</div>
                <div className="text-xs sm:text-sm text-gray-500">Years Marketing</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-red-300">130+</div>
                <div className="text-xs sm:text-sm text-gray-500">Apps Shipped</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}