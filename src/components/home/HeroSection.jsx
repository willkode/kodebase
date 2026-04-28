import React from 'react';
import { Link } from 'react-router-dom';
import { Mic } from 'lucide-react';

const HERO_IMAGE =
"https://media.base44.com/images/public/6929fb00a7a87c74088419c3/54c15dade_e6fa9fbb-3b54-445e-96cd-cdff776bc355.png";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0a0e17] min-h-[680px] lg:min-h-[760px]">
      {/* Pink and blue blur effects behind image */}
      <div
        className="absolute top-1/4 right-[20%] w-[400px] h-[400px] bg-pink-500/30 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true" />
      <div
        className="absolute bottom-1/4 right-[10%] w-[450px] h-[450px] bg-blue-500/25 rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true" />
      {/* Background image — scaled to full height, right-aligned */}
      <div
        className="absolute inset-0 bg-no-repeat bg-right"
        style={{ backgroundImage: `url(${HERO_IMAGE})`, backgroundSize: 'auto 100%' }}
        aria-hidden="true" />
      {/* Left-side gradient overlay for text readability */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0a0e17] via-[#0a0e17]/50 to-transparent pointer-events-none"
        aria-hidden="true" />
      {/* Left-side gradient overlay for text readability */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0a0e17] via-[#0a0e17]/80 to-transparent pointer-events-none"
        aria-hidden="true" />
      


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
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/services" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-wider text-sm px-7 py-4 rounded-md shadow-lg shadow-red-600/30 transition-colors">VIEW SERVICES
            </Link>
            <Link
              to="/About" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold uppercase tracking-wider text-sm px-7 py-4 rounded-md transition-colors">ABOUT ME
            </Link>
          </div>
        </div>
      </div>
    </section>);

}