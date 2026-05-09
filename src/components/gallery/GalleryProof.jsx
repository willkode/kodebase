import React from "react";
import { motion } from "framer-motion";
import { GALLERY_IMAGES } from "./GalleryImages";

const STATS = [
  { value: "30+", label: "Years building software" },
  { value: "500+", label: "Apps shipped" },
  { value: "10k+", label: "Vibe coders helped" },
  { value: "100%", label: "Real results" },
];

export default function GalleryProof() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0"
      >
        <img src={GALLERY_IMAGES.proofBg} alt="" className="w-full h-full object-cover" />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/50 to-black/90" />

      <div className="relative max-w-[1300px] mx-auto px-6 py-32 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-20 max-w-2xl mx-auto"
        >
          <div className="text-[10px] font-light tracking-[0.4em] text-white/60 uppercase mb-6">
            Chapter Four — The Evidence
          </div>
          <h2 className="font-gallery text-5xl md:text-7xl font-light text-white leading-[0.95] tracking-tight">
            The numbers
            <br />
            <span className="italic font-extralight text-white/80">speak.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              className="text-center"
            >
              <div className="font-gallery text-5xl md:text-7xl font-extralight text-white tracking-tighter leading-none mb-3">
                {stat.value}
              </div>
              <div className="text-[10px] md:text-xs font-light tracking-[0.2em] text-white/60 uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}