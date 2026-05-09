import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GALLERY_IMAGES } from "./GalleryImages";

const PATHS = [
  {
    eyebrow: "Path I",
    title: "Learn",
    body: "Free tools, prompt libraries, and a community for builders who want to ship themselves.",
    href: "/Tools",
    accent: "text-blue-200",
    glow: "from-blue-500/40 to-transparent",
  },
  {
    eyebrow: "Path II",
    title: "Hire",
    body: "Skip the curve. I'll build, fix, or audit — and hand you something that runs.",
    href: "/services",
    accent: "text-red-200",
    glow: "from-red-500/40 to-transparent",
  },
];

export default function GalleryPaths() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0"
      >
        <img src={GALLERY_IMAGES.pathsBg} alt="" className="w-full h-full object-cover" />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/60 to-black/90" />

      <div className="relative max-w-[1300px] mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-20 max-w-2xl mx-auto"
        >
          <div className="text-[10px] font-light tracking-[0.4em] text-white/60 uppercase mb-6">
            Chapter Two — The Crossroads
          </div>
          <h2 className="font-gallery text-5xl md:text-7xl font-light text-white leading-[0.95] tracking-tight mb-6">
            Two paths.
            <br />
            <span className="italic font-extralight text-white/80">One choice.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {PATHS.map((path, idx) => (
            <motion.div
              key={path.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: idx * 0.2 }}
            >
              <Link to={path.href}>
                <div className="group relative overflow-hidden rounded-2xl bg-white/[0.02] backdrop-blur-sm border border-white/10 hover:border-white/30 transition-all duration-500 p-12 md:p-16 h-full">
                  <div className={`absolute -top-20 -right-20 w-60 h-60 bg-gradient-to-bl ${path.glow} rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition-opacity duration-700`} />

                  <div className="relative">
                    <div className={`text-[10px] font-light tracking-[0.4em] ${path.accent} uppercase mb-6`}>
                      {path.eyebrow}
                    </div>
                    <h3 className="font-gallery text-6xl md:text-7xl font-light text-white tracking-tight mb-6">
                      {path.title}
                    </h3>
                    <p className="font-gallery text-base md:text-lg text-white/60 leading-relaxed mb-10 font-light max-w-md">
                      {path.body}
                    </p>
                    <div className="inline-flex items-center gap-2 text-white/80 group-hover:text-white text-sm font-light tracking-wider uppercase transition-colors">
                      Take this path
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-500" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}