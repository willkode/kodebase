import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import HeroSlide from "./HeroSlide";
import HeroTerminal from "./HeroTerminal";
import slides from "./heroSlides";

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [glitch, setGlitch] = useState(false);
  const [paused, setPaused] = useState(false);

  // Glitch effect
  useEffect(() => {
    const id = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 150);
    }, 3000 + Math.random() * 2000);
    return () => clearInterval(id);
  }, []);

  // Auto-advance
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(id);
  }, [paused]);

  const goTo = useCallback((idx) => {
    setCurrent(idx);
    setPaused(true);
    setTimeout(() => setPaused(false), 15000);
  }, []);

  const prev = () => goTo((current - 1 + slides.length) % slides.length);
  const next = () => goTo((current + 1) % slides.length);

  const slide = slides[current];

  return (
    <section className="relative min-h-[85vh] overflow-hidden bg-[#0a0e17]">
      <link
        href="https://fonts.googleapis.com/css2?family=Saira+Semi+Condensed:wght@300;400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />

      {/* Scanlines */}
      <div
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
        }}
      />

      {/* Grid bg */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glowing orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px] z-[2]" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-red-500/10 rounded-full blur-[150px] z-[2]" />

      <div className="relative z-10 container mx-auto px-6 flex items-center justify-center min-h-[85vh]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full py-16">
          
          {/* Left — Slide Content */}
          <div>
            <HeroSlide slide={slide} glitch={glitch} />
          </div>

          {/* Right — Terminal */}
          <HeroTerminal slide={slide} />
        </div>
      </div>

      {/* Slide Controls */}
      <div className="absolute bottom-12 left-0 right-0 z-30">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4">
            {/* Arrows */}
            <button
              onClick={prev}
              className="w-9 h-9 rounded-lg border border-gray-700 bg-[#111827]/80 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-500 transition-colors"
              aria-label="Previous service"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Dots with labels */}
            <div className="flex items-center gap-2 overflow-x-auto">
              {slides.map((s, i) => (
                <button
                  key={s.title}
                  onClick={() => goTo(i)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                    i === current
                      ? "bg-red-600/20 border border-red-500/40 text-red-400"
                      : "bg-white/5 border border-white/10 text-gray-500 hover:text-gray-300 hover:border-gray-600"
                  }`}
                  aria-label={`Go to ${s.title}`}
                >
                  <s.icon className="w-3 h-3" />
                  <span className="hidden sm:inline">{s.title}</span>
                </button>
              ))}
            </div>

            <button
              onClick={next}
              className="w-9 h-9 rounded-lg border border-gray-700 bg-[#111827]/80 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-500 transition-colors"
              aria-label="Next service"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0f1923] to-transparent z-10" />
    </section>
  );
}