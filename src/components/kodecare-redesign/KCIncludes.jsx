import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function KCIncludes({ items }) {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            What's included
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
            Everything you'd hire a dev team for.
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            Use your monthly hours however you need — across development, optimization, strategy, or maintenance.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.35, delay: Math.min(i * 0.05, 0.2), ease: "easeOut" }}
                className="group flex flex-col bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-xl overflow-hidden transition-all hover:-translate-y-0.5"
              >
                {item.image && (
                  <div className="relative aspect-[16/7] overflow-hidden bg-black">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] via-[#161b22]/30 to-transparent" />
                    <div className="absolute top-3 left-3 w-10 h-10 rounded-lg bg-black/70 backdrop-blur-sm border border-red-500/30 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-red-400" />
                    </div>
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-white font-bold text-lg mb-3">{item.title}</h3>
                  <ul className="space-y-2">
                    {item.items.map((sub) => (
                      <li key={sub} className="flex items-start gap-2 text-gray-300 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}