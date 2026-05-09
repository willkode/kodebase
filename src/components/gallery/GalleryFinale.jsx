import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GALLERY_IMAGES } from "./GalleryImages";

export default function GalleryFinale() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center">
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img src={GALLERY_IMAGES.finale} alt="" className="w-full h-full object-cover" />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/95" />

      <div className="relative max-w-[1300px] mx-auto px-6 py-32 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-[10px] font-light tracking-[0.4em] text-white/60 uppercase mb-8">
            Final Chapter
          </div>
          <h2 className="font-gallery text-5xl md:text-7xl lg:text-8xl font-light text-white leading-[0.95] tracking-tight mb-8">
            Stop spinning.
            <br />
            <span className="italic font-extralight bg-gradient-to-r from-red-300 via-white to-blue-300 bg-clip-text text-transparent">
              Start shipping.
            </span>
          </h2>
          <p className="font-gallery text-lg md:text-xl text-white/60 max-w-xl mx-auto mb-14 font-light leading-relaxed">
            Your next chapter doesn't write itself. Pick a path.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/services">
              <button className="group inline-flex items-center justify-center gap-3 px-10 h-14 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-all w-full sm:w-auto">
                Hire Me
              </button>
            </Link>
            <Link to="/Tools">
              <button className="inline-flex items-center justify-center gap-3 px-10 h-14 border border-white/30 hover:border-white/60 text-white font-light rounded-full transition-all w-full sm:w-auto">
                Browse Free Tools
              </button>
            </Link>
          </div>

          <div className="mt-14 text-sm text-white/40 font-light">
            Or{" "}
            <Link to="/Contact" className="text-white/70 hover:text-white underline underline-offset-4 transition-colors">
              start a conversation
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}