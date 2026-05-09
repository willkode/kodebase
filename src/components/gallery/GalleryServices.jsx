import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GALLERY_IMAGES } from "./GalleryImages";

const SERVICES = [
  { title: "Kode Sessions", subtitle: "1-on-1 expert time", href: "/services/kode-sessions", image: GALLERY_IMAGES.service1 },
  { title: "ER Service", subtitle: "Emergency app rescue", href: "/services/er-service", image: GALLERY_IMAGES.service2 },
  { title: "Security Audit", subtitle: "Full review + fix", href: "/services/security-audit", image: GALLERY_IMAGES.service3 },
  { title: "Sentinel Pro", subtitle: "24/7 monitoring", href: "/services/sentinel-pro", image: GALLERY_IMAGES.service4 },
  { title: "KodeCare", subtitle: "Ongoing retainer", href: "/services/kodecare", image: GALLERY_IMAGES.service5 },
  { title: "Hire Me", subtitle: "Custom builds", href: "/services/hire-me", image: GALLERY_IMAGES.service6 },
];

export default function GalleryServices() {
  return (
    <section className="relative w-full bg-black overflow-hidden">
      <div className="relative max-w-[1300px] mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-20 max-w-2xl mx-auto"
        >
          <div className="text-[10px] font-light tracking-[0.4em] text-white/60 uppercase mb-6">
            Chapter Three — The Offerings
          </div>
          <h2 className="font-gallery text-5xl md:text-7xl font-light text-white leading-[0.95] tracking-tight mb-6">
            Six ways
            <br />
            <span className="italic font-extralight text-white/80">to ship.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: (idx % 3) * 0.1 }}
            >
              <Link to={service.href}>
                <div className="group relative aspect-square overflow-hidden rounded-2xl bg-[#0a0a0a] border border-white/5">
                  <img
                    src={service.image}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                  <div className="absolute inset-0 p-7 md:p-8 flex flex-col justify-end">
                    <div className="text-[10px] font-light tracking-[0.3em] text-white/60 uppercase mb-2">
                      {service.subtitle}
                    </div>
                    <div className="flex items-end justify-between gap-3">
                      <h3 className="font-gallery text-2xl md:text-3xl font-light text-white tracking-tight leading-tight">
                        {service.title}
                      </h3>
                      <div className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 shrink-0">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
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