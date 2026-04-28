import React from 'react';
import { Mic } from 'lucide-react';

const HERO_IMAGE =
  "https://media.base44.com/images/public/69e212eda6321ed7c7ec50ef/ce5d2282c_will-kode-goat.png";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0a0e17] min-h-[680px] lg:min-h-[760px]">
      {/* Background image — right side, full-bleed */}
      <div
        className="absolute inset-y-0 right-0 w-full lg:w-[65%] bg-no-repeat bg-cover bg-center lg:bg-right"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        aria-hidden="true"
      />

      {/* Left-to-right dark gradient over the image to keep text readable */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, #0a0e17 0%, #0a0e17 35%, rgba(10,14,23,0.85) 50%, rgba(10,14,23,0.4) 70%, rgba(10,14,23,0.1) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Bottom fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(10,14,23,0.85) 70%, #0a0e17 100%)",
        }}
        aria-hidden="true"
      />

      {/* Decorative red corner accent (right edge) */}
      <div
        className="hidden lg:block absolute top-12 right-0 h-[78%] w-[2px] bg-red-500/70 z-[3]"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute top-12 right-0 w-32 h-[2px] bg-red-500/70 z-[3]"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute bottom-24 right-0 w-32 h-[2px] bg-red-500/70 z-[3]"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-2xl pt-16 pb-20 lg:pt-24 lg:pb-28">
          <p className="text-cyan-400 text-xs sm:text-sm font-bold uppercase tracking-[0.25em] mb-5">
            Welcome to
          </p>
          <h1 className="font-heading font-black leading-[0.9] tracking-tight mb-6 text-6xl sm:text-7xl lg:text-8xl">
            <span className="block text-white">Kode</span>
            <span className="block text-red-500">Base</span>
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
            I'm Will Kode, founder of KodeBase. With 30+ years in full-stack development and 16+ years in high-level marketing, I build digital experiences that attract the right audience, convert more customers, and support scale.
          </p>
          <a
            href="#subscribe"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-wider text-sm px-7 py-4 rounded-md shadow-lg shadow-red-600/30 transition-colors"
          >
            <Mic className="w-4 h-4" />
            Subscribe Now
          </a>
        </div>
      </div>
    </section>
  );
}