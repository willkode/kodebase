import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GALLERY_IMAGES } from "./GalleryImages";

export default function GalleryAbout() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center bg-black">
      <div className="relative max-w-[1300px] mx-auto px-6 py-32 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="relative aspect-[3/4] rounded-3xl overflow-hidden"
          >
            <img src={GALLERY_IMAGES.about} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: 0.2 }}
          >
            <div className="text-[10px] font-light tracking-[0.4em] text-white/60 uppercase mb-6">
              Chapter Six — The Architect
            </div>
            <h2 className="font-gallery text-5xl md:text-6xl font-light text-white leading-[0.95] tracking-tight mb-8">
              Will Kode.
              <br />
              <span className="italic font-extralight text-white/70">30 years of code.</span>
            </h2>
            <p className="font-gallery text-lg text-white/60 leading-relaxed font-light mb-6">
              Built and shipped software since dial-up. Now I help vibe coders ship real, working apps with AI — and rescue projects when things go sideways.
            </p>
            <p className="font-gallery text-lg text-white/60 leading-relaxed font-light mb-10">
              No fluff. No agency runaround. Just code that works.
            </p>
            <Link to="/About">
              <button className="group inline-flex items-center gap-3 px-8 h-13 py-4 border border-white/20 hover:border-white/60 text-white/90 hover:text-white rounded-full transition-all">
                Read the full story
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}