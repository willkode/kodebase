import React from "react";
import { motion } from "framer-motion";
import { GALLERY_IMAGES } from "./GalleryImages";

export default function GalleryProblem() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0"
      >
        <img src={GALLERY_IMAGES.problemBg} alt="" className="w-full h-full object-cover" />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />

      <div className="relative max-w-[1300px] mx-auto px-6 py-32 w-full">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="text-[10px] font-light tracking-[0.4em] text-red-300/80 uppercase mb-6">
            Chapter One — The Chaos
          </div>
          <h2 className="font-gallery text-5xl md:text-7xl font-light text-white leading-[0.95] tracking-tight mb-8">
            Every builder
            <br />
            <span className="italic font-extralight text-red-200">hits the wall.</span>
          </h2>
          <p className="font-gallery text-lg md:text-xl text-white/70 leading-relaxed font-light">
            Broken apps. Failing prompts. Tutorial loops. The same walls — again and again, in the dark.
          </p>
        </motion.div>
      </div>
    </section>
  );
}