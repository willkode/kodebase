import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Target, ChevronRight, Zap, CheckCircle2, MessageSquare, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function HeroSection() {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 150);
    }, 3000 + Math.random() * 2000);
    return () => clearInterval(id);
  }, []);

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

      {/* Background video — right-aligned, fades left */}
      <div className="absolute inset-0 z-[1] hidden lg:block">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 right-0 w-[60%] h-full object-cover"
          style={{ filter: "brightness(0.4) saturate(0.8)" }}
          src="https://prod-ao-ext.cdn.opus.pro/motion-graphics/copy-motion/69adc47b0afea7b7ebbc3f91/videos/video_e5da8127-0e5a-4f2d-93a6-e5b633ca1fcb.mp4"
        />
        {/* Fade to dark towards left */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e17] via-[#0a0e17]/90 to-transparent" />
        {/* Top/bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e17]/60 via-transparent to-[#0a0e17]/80" />
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px] z-[2]" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-red-500/10 rounded-full blur-[150px] z-[2]" />

      <div className="relative z-10 container mx-auto px-6 flex items-center justify-center min-h-[85vh]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full py-16">
          
          {/* Left — Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 text-[10px] sm:text-xs uppercase tracking-[0.3em] font-bold text-red-400 border border-red-500/30 bg-red-500/5 rounded-full mb-6">
                <Zap className="w-3 h-3" />
                New Service
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-[1.1] mb-6"
              style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <span className="text-white" style={glitch ? { textShadow: "2px 0 #ff0000, -2px 0 #00ffff" } : undefined}>
                Go To
              </span>
              <br />
              <span className="text-red-500" style={glitch ? { textShadow: "2px 0 #ff0000, -2px 0 #00ffff" } : undefined}>
                Market
              </span>
            </motion.h1>

            <motion.p
              className="text-gray-300 text-base sm:text-lg max-w-lg leading-relaxed mb-8"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Stop promoting. Start getting found. Live strategy sessions where Will Kode walks you through a proven Reddit, LinkedIn, and X system — built to earn trust, not just clicks.
            </motion.p>

            <motion.div
              className="space-y-3 mb-8"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              {[
                "Reddit strategy — show up as a helpful expert, not a marketer",
                "LinkedIn playbook — prime your network before posting",
                "X (Twitter) system — stay visible with sharp, consistent insights",
                "Custom weekly cadence across all 3 platforms",
              ].map((item, i) => (
                <p key={i} className="flex items-center gap-3 text-emerald-400 text-sm sm:text-base">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  {item}
                </p>
              ))}
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <Link to="/services/go-to-market">
                <Button className="bg-red-600 hover:bg-red-500 text-white px-8 py-6 text-base font-bold uppercase tracking-wider rounded-lg transition-all shadow-none border-none">
                  Book a Session
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/services">
                <Button
                  variant="outline"
                  className="border-gray-700 bg-transparent text-white hover:bg-white/5 hover:text-white px-8 py-6 text-base rounded-lg"
                >
                  View All Services
                </Button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-4 sm:gap-8 pt-10"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              <div>
                <div className="text-xl sm:text-2xl font-bold text-white">$100</div>
                <div className="text-xs sm:text-sm text-gray-500">Per Hour</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-white">3</div>
                <div className="text-xs sm:text-sm text-gray-500">Platforms Covered</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-white">Live</div>
                <div className="text-xs sm:text-sm text-gray-500">1-on-1 Sessions</div>
              </div>
            </motion.div>
          </div>

          {/* Right — Terminal visual */}
          <motion.div
            className="relative hidden lg:block"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-red-500/10">
              {/* Title bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#111827] border-b border-white/5">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <span className="w-3 h-3 rounded-full bg-green-500/40" />
                <span className="ml-3 text-[11px] text-gray-500 font-mono">gtm-strategy — session</span>
              </div>
              {/* Terminal body */}
              <div className="bg-[#080c14] p-6 font-mono text-[12px] sm:text-[13px] leading-relaxed min-h-[400px] space-y-2">
                <p className="text-gray-500">$ gtm --audit current-strategy</p>
                <p className="text-red-400">✗ No system detected — random posting</p>
                <p className="text-gray-500 mt-4">$ gtm --build-plan</p>
                <p className="text-gray-400">Analyzing target audience...</p>
                <p className="text-gray-400">Mapping platform fit...</p>
                <p className="text-gray-400">Building content cadence...</p>
                <div className="mt-4 border border-emerald-500/30 bg-emerald-500/5 rounded p-3">
                  <p className="text-emerald-400 font-bold">✓ Strategy Built</p>
                  <div className="mt-2 space-y-1.5">
                    <p className="text-gray-400 flex items-center gap-2"><span className="text-red-400">Reddit:</span> <span className="text-white">3 subreddits identified</span></p>
                    <p className="text-gray-400 flex items-center gap-2"><span className="text-blue-400">LinkedIn:</span> <span className="text-white">Comment-first approach</span></p>
                    <p className="text-gray-400 flex items-center gap-2"><span className="text-sky-400">X:</span> <span className="text-white">Reply + thread system</span></p>
                  </div>
                </div>
                <p className="text-emerald-400 mt-3">→ Weekly cadence: 5 posts across 3 platforms</p>
                <p className="text-emerald-400">→ First engagement target: Day 1</p>
                <div className="mt-4 flex items-center gap-2">
                  <Target className="w-3 h-3 text-gray-500" />
                  <span className="text-gray-500">Goal: Earn trust, not just clicks</span>
                </div>
                <p className="text-gray-600 mt-4 animate-pulse">█</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0f1923] to-transparent z-10" />
    </section>
  );
}