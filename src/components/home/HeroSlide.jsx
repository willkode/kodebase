import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function HeroSlide({ slide, glitch }) {
  const Icon = slide.icon;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={slide.title}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -30 }}
        transition={{ duration: 0.5 }}
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 text-[10px] sm:text-xs uppercase tracking-[0.3em] font-bold text-red-400 border border-red-500/30 bg-red-500/5 rounded-full mb-6">
          <Icon className="w-3 h-3" />
          {slide.badge}
        </span>

        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-[1.1] mb-6"
          style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
        >
          <span className="text-white" style={glitch ? { textShadow: "2px 0 #ff0000, -2px 0 #00ffff" } : undefined}>
            {slide.line1}
          </span>
          <br />
          <span className="text-red-500" style={glitch ? { textShadow: "2px 0 #ff0000, -2px 0 #00ffff" } : undefined}>
            {slide.line2}
          </span>
        </h1>

        <p className="text-gray-300 text-base sm:text-lg max-w-lg leading-relaxed mb-8">
          {slide.description}
        </p>

        <div className="space-y-3 mb-8">
          {slide.bullets.map((item, i) => {
            const BulletIcon = slide.bulletIcon;
            return (
              <p key={i} className="flex items-center gap-3 text-emerald-400 text-sm sm:text-base">
                <BulletIcon className="w-4 h-4 flex-shrink-0" />
                {item}
              </p>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-4">
          <Link to={slide.ctaHref}>
            <Button className="bg-red-600 hover:bg-red-500 text-white px-8 py-6 text-base font-bold uppercase tracking-wider rounded-lg transition-all shadow-none border-none">
              {slide.ctaLabel}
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
        </div>

        <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-10">
          {slide.stats.map((stat, i) => (
            <div key={i}>
              <div className="text-xl sm:text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs sm:text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}