import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Zap, ChevronRight, Code2, Shield, Wrench } from "lucide-react";
import { trackEvent } from '@/components/GoogleAnalytics';

const trackCta = (params) => {
  try {
    trackEvent('cta_click', params);
  } catch (_e) { /* non-blocking */ }
};

export default function Home2Hero() {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 150);
    }, 3500 + Math.random() * 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-[80vh] overflow-hidden bg-[#0a0e17]">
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
      <div className="absolute top-20 right-10 w-72 h-72 bg-purple-600/15 rounded-full blur-[120px] z-[2]" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-red-500/10 rounded-full blur-[150px] z-[2]" />

      <div className="relative z-10 container mx-auto px-6 flex items-center justify-center min-h-[80vh]">
        <div className="max-w-3xl text-center py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 text-[10px] sm:text-xs uppercase tracking-[0.3em] font-bold text-purple-400 border border-purple-500/30 bg-purple-500/5 rounded-full mb-6">
              <Zap className="w-3 h-3" />
              The #1 Resource Hub for Base44 Builders
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl lg:text-7xl font-black uppercase leading-[1.05] mb-6"
            style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="text-white" style={glitch ? { textShadow: "2px 0 #ff0000, -2px 0 #00ffff" } : undefined}>
              Build Smarter
            </span>
            <br />
            <span className="text-red-500" style={glitch ? { textShadow: "2px 0 #ff0000, -2px 0 #00ffff" } : undefined}>
              With KodeBase
            </span>
          </motion.h1>

          <motion.p
            className="text-gray-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-10"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Tools, prompts, security agents, and resources built by a 30-year developer — everything you need to ship better Base44 apps, faster.
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <Link to={createPageUrl("Sentinel")} onClick={() => trackCta({ cta_label: 'Get Sentinel', cta_location: 'home_hero_primary', destination: createPageUrl('Sentinel') })}>
              <Button className="bg-red-600 hover:bg-red-500 text-white px-8 py-6 text-base font-bold uppercase tracking-wider rounded-lg shadow-lg shadow-red-500/25 transition-all hover:shadow-red-500/40">
                <Shield className="w-5 h-5 mr-2" />
                Get Sentinel
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to={createPageUrl("Resources")} onClick={() => trackCta({ cta_label: 'Browse Resources', cta_location: 'home_hero_secondary', destination: createPageUrl('Resources') })}>
              <Button variant="outline" className="border-gray-700 bg-transparent text-white hover:bg-white/5 hover:text-white px-8 py-6 text-base rounded-lg">
                Browse Resources
              </Button>
            </Link>
          </motion.div>

          {/* Quick stats */}
          <motion.div
            className="grid grid-cols-3 gap-6 max-w-md mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            {[
              { icon: Shield, label: "Security Agent", value: "Sentinel" },
              { icon: Wrench, label: "Builder Tools", value: "6+" },
              { icon: Code2, label: "Free Prompts", value: "20+" },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <s.icon className="w-5 h-5 text-red-400 mx-auto mb-1" />
                <div className="text-lg sm:text-xl font-bold text-white">{s.value}</div>
                <div className="text-xs text-gray-500">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0e17] to-transparent z-10" />
    </section>
  );
}