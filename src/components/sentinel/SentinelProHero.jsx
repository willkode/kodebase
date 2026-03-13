import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";

export default function SentinelProHero({ onApply, onLearnMore }) {
  return (
    <section className="relative pt-20 pb-16 overflow-hidden min-h-[70vh] flex items-center">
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
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e17] via-[#0a0e17]/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e17]/60 via-transparent to-[#0a0e17]/80" />
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px] z-[2]" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-[150px] z-[2]" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8">
            <Shield className="w-4 h-4 text-gray-300" />
            <span className="text-sm text-gray-300">Premium Security Package</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            Sentinel Pro Setup +{" "}
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">Security Hardening</span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-6 leading-relaxed">
            Custom Sentinel setup, app review, and security guidance for builders who need serious protection.
          </p>

          <p className="text-gray-200 text-base mb-8 font-medium">$250 one-time fee</p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              onClick={onApply}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-base font-semibold rounded-lg shadow-lg shadow-red-500/25"
            >
              Apply for Sentinel Pro
            </Button>
            <Button
              onClick={onLearnMore}
              className="bg-white/10 border border-white/20 text-white hover:bg-white/20 px-8 py-6 text-base font-semibold rounded-lg"
            >
              See What's Included
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}