import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { ChevronRight, Play } from "lucide-react";
import JoinCommunityModal from './JoinCommunityModal';
import HeroAnimation from '@/components/HeroAnimation';

export default function HeroSection() {
  const [showJoinModal, setShowJoinModal] = useState(false);

  return (
    <section className="relative min-h-[80vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/21f6d107d_Gemini_Generated_Image_jnr9nrjnr9nrjnr9.png"
          alt="Gaming Setup"
          loading="eager"
          className="w-full h-full object-cover" />

        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e17]/95 via-[#0a0e17]/80 to-transparent"></div>
      </div>
      
      {/* Glowing orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/30 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/20 rounded-full blur-[150px]"></div>
      <div className="absolute top-40 right-40 w-64 h-64 bg-red-500/20 rounded-full blur-[100px]"></div>

      <div className="relative z-10 container mx-auto px-6 py-16 flex items-center justify-center min-h-[80vh]">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2">
                  <span className="text-sm text-red-300">Hosted by: Will Kode</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
                    <span className="text-white">Master the Art of</span>
                    <br />
                    <span className="text-red-500">Vibe Coding</span>
                  </h1>

                  <p className="text-gray-300 text-base sm:text-lg max-w-lg leading-relaxed">
                    Learn to build full-stack apps with AI, master prompt engineering, and get access to pro tools, templates, and a community of builders.
                  </p>

                  <div className="space-y-2 text-orange-400 text-base">
                    <p className="flex items-center gap-2"><span>✔</span> Build full-stack apps with AI assistance</p>
                    <p className="flex items-center gap-2"><span>✔</span> WebApps, Desktop Apps, Mobile Apps</p>
                    <p className="flex items-center gap-2"><span>✔</span> Learn prompt engineering for developers</p>
                    <p className="flex items-center gap-2"><span>✔</span> Learn marketing strategies to grow your app user base</p>
                  </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
                <a href="#pricing">
                  <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-lg shadow-red-500/25 transition-all hover:shadow-red-500/40">
                    Start Building (Its Free)
                    <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
                </a>
                <Button
                                    variant="outline"
                                    className="border-0 bg-transparent text-white hover:bg-red-500/10 hover:text-white px-8 py-6 text-lg rounded-lg"
                                    onClick={() => setShowJoinModal(true)}>

                                                            <Play className="w-5 h-5 mr-2 text-red-500" />
                                                            Watch Intro
                                                          </Button>
              </div>



              {/* Stats */}
                <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6">
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-white">30+</div>
                    <div className="text-xs sm:text-sm text-gray-500">Years Experience</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-white">130+</div>
                    <div className="text-xs sm:text-sm text-gray-500">Apps Shipped</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-white">2K+</div>
                    <div className="text-xs sm:text-sm text-gray-500">Members</div>
                  </div>
                </div>
          </div>
          
          {/* Right content - Will Kode */}
          <div className="relative flex justify-center z-30 hidden lg:block">
            <div className="relative">
              {/* Glow behind character */}
              <div className="absolute inset-0 bg-gradient-to-t from-red-600/40 via-transparent to-transparent blur-3xl"></div>
              
              {/* Will Kode image */}
              <div className="relative w-full max-w-[700px] h-[400px] sm:h-[600px] lg:h-[800px] flex items-center justify-center">
                                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/8d813722e_willkode.png"
                  alt="Will Kode"
                  loading="eager"
                  className="relative z-30 w-full h-full object-cover scale-110" />

              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0f1923] to-transparent"></div>

      {/* Join Community Modal */}
      <JoinCommunityModal
        isOpen={showJoinModal}
        onClose={() => setShowJoinModal(false)} />

      </section>);

}