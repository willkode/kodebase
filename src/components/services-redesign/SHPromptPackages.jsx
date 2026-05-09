import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Package } from "lucide-react";

export default function SHPromptPackages({ packages, onSelect }) {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
              <Package className="w-3.5 h-3.5" />
              Prompt Packages
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
              Pro-grade prompt libraries.
            </h2>
            <p className="text-gray-400 text-base md:text-lg max-w-2xl leading-relaxed">
              Ready-to-use prompt systems you can drop into your Base44 app — DIY or done-for-you setup.
            </p>
          </div>
          <Link
            to="/services/prompt-packages"
            className="group inline-flex items-center justify-center gap-2 px-5 h-11 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold rounded-xl border border-white/15 hover:border-white/30 transition-all whitespace-nowrap w-fit"
          >
            View all packages
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {packages.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3), ease: "easeOut" }}
            >
              <Link
                to={`/services/prompt-packages/${p.slug}`}
                onClick={() => onSelect(p)}
                className="group flex flex-col h-full bg-[#161b22] border border-gray-800 hover:border-red-500/50 rounded-2xl overflow-hidden transition-all hover:-translate-y-0.5"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-black">
                  <img
                    src={p.card_image}
                    alt={p.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] via-[#161b22]/20 to-transparent" />
                  {p.badge && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider">
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-white font-bold text-lg leading-tight mb-1 group-hover:text-red-400 transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-gray-500 text-xs mb-3">{p.tagline}</p>
                  <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-1">
                    {p.short_description}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-4 border-t border-gray-800/60">
                    <div className="text-xs">
                      <span className="text-white font-semibold">{p.priceLabel}</span>
                      <span className="text-gray-500"> DIY</span>
                      <span className="text-gray-700"> · </span>
                      <span className="text-white font-semibold">{p.setup_total_label}</span>
                      <span className="text-gray-500"> setup</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-red-400 group-hover:translate-x-0.5 transition-all shrink-0" />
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