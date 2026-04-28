import React from 'react';
import { Link } from 'react-router-dom';
import { Mic } from 'lucide-react';

const HERO_IMAGE = "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/c49843a03_will-kode-goat.png";

const SOCIALS = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/@kodebaseofficial",
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    href: "https://x.com/iamwillkode",
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Discord",
    href: "https://discord.com/invite/cwEv93EwBA",
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@kodebase",
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0a0e17]">
      {/* Scanlines */}
      <div
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
        }}
      />

      {/* Grid bg */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glowing orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px] z-[2]" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-red-500/10 rounded-full blur-[150px] z-[2]" />

      {/* Decorative red corner accent (right side, like the mock) */}
      <div
        className="pointer-events-none absolute top-0 right-0 h-full w-1/2 z-[3] hidden md:block"
        style={{
          background:
            "linear-gradient(115deg, transparent 60%, rgba(239,68,68,0.18) 60%, rgba(239,68,68,0.18) 62%, transparent 62%)",
        }}
      />

      <div className="relative z-10 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center pt-12 pb-10 lg:pt-16 lg:pb-14">
          {/* Left — Copy + CTA */}
          <div className="order-2 lg:order-1">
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

          {/* Right — Hero Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative">
              <img
                src={HERO_IMAGE}
                alt="Will Kode — founder of KodeBase, hooded with headphones at the mic"
                className="w-full h-auto max-w-2xl mx-auto select-none"
                draggable={false}
              />
            </div>
          </div>
        </div>

        {/* Social row */}
        <div className="border-t border-white/10 py-5">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-12">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm font-medium"
                >
                  <span aria-hidden="true">{s.svg}</span>
                  <span>{s.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#0f1923] to-transparent z-10 pointer-events-none" />
    </section>
  );
}