import React from "react";
import { motion } from "framer-motion";
import { GALLERY_IMAGES } from "./GalleryImages";

const STEPS = [
  { number: "I", title: "We talk.", body: "Send me your project. I review your stack, your problem, your goal — no fluff, no decks." },
  { number: "II", title: "I build.", body: "Whether a fix, an audit, or a full build — I write the code, run the tests, document everything." },
  { number: "III", title: "You ship.", body: "Working app. Clear handoff. Something that actually runs in production." },
];

export default function GalleryProcess() {
  return (
    <section className="relative w-full bg-black overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 opacity-30"
      >
        <img src={GALLERY_IMAGES.processBg} alt="" className="w-full h-full object-cover" />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />

      <div className="relative max-w-[1300px] mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-24 max-w-2xl mx-auto"
        >
          <div className="text-[10px] font-light tracking-[0.4em] text-white/60 uppercase mb-6">
            Chapter Five — The Process
          </div>
          <h2 className="font-gallery text-5xl md:text-7xl font-light text-white leading-[0.95] tracking-tight">
            Three steps.
            <br />
            <span className="italic font-extralight text-white/80">No surprises.</span>
          </h2>
        </motion.div>

        <div className="space-y-20 md:space-y-32 max-w-4xl mx-auto">
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className={`flex flex-col ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-10 md:gap-16`}
            >
              <div className="flex-shrink-0">
                <div className="font-gallery text-[120px] md:text-[180px] font-extralight bg-gradient-to-br from-red-300 via-white to-blue-300 bg-clip-text text-transparent leading-none tracking-tighter">
                  {step.number}
                </div>
              </div>
              <div className={`flex-1 ${idx % 2 === 0 ? "md:text-left" : "md:text-right"} text-center`}>
                <h3 className="font-gallery text-4xl md:text-5xl font-light text-white tracking-tight mb-5">
                  {step.title}
                </h3>
                <p className="font-gallery text-lg md:text-xl text-white/60 leading-relaxed font-light max-w-xl mx-auto md:mx-0">
                  {step.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}