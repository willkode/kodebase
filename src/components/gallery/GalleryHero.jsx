import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GALLERY_IMAGES } from "./GalleryImages";

export default function GalleryHero() {
  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
      {/* Full-bleed AI image */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src={GALLERY_IMAGES.hero}
          alt=""
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Vignette + gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.7)_100%)]" />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
          className="text-center max-w-5xl"
        >
          <div className="text-[10px] md:text-xs font-light tracking-[0.4em] text-white/60 uppercase mb-8">
            An AI-Designed Experience
          </div>

          <h1 className="font-gallery text-5xl md:text-7xl lg:text-9xl font-light text-white leading-[0.9] tracking-tight mb-8">
            Where code
            <br />
            <span className="italic font-extralight bg-gradient-to-r from-red-300 via-white to-blue-300 bg-clip-text text-transparent">
              becomes art.
            </span>
          </h1>

          <p className="font-gallery text-base md:text-lg text-white/70 max-w-xl mx-auto mb-12 font-light leading-relaxed">
            A cinematic journey through systems, services, and the work of Will Kode.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/services">
              <button className="group inline-flex items-center gap-3 px-8 h-14 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-all">
                Begin the journey
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link to="/">
              <button className="inline-flex items-center gap-3 px-8 h-14 text-white/80 hover:text-white font-light transition-colors">
                Or visit the main site
              </button>
            </Link>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 text-[10px] tracking-[0.3em] uppercase"
        >
          Scroll
        </motion.div>
      </div>
    </section>
  );
}