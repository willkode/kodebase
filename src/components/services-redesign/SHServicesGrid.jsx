import React from "react";
import { motion } from "framer-motion";
import SHServiceCard from "./SHServiceCard";

export default function SHServicesGrid({ services, onSelect }) {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="mb-10">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            All services
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
            Pick what fits your stage.
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl leading-relaxed">
            From a one-hour debug session to ongoing monthly support — choose the level of help you need.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3), ease: "easeOut" }}
            >
              <SHServiceCard service={s} onSelect={onSelect} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}