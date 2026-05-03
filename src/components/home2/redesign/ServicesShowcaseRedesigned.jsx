import React from "react";
import { motion } from "framer-motion";
import { Headphones, Wrench, ShieldCheck, MonitorCheck, Briefcase, Heart, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SectionHeader from "./SectionHeader";

const services = [
  {
    icon: Headphones,
    title: "Kode Sessions",
    desc: "1-on-1 live sessions with a 30-year dev. Get unstuck, learn architecture, and level up your builds.",
    href: "/services/kode-sessions",
    accent: "red",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/2098f643f_generated_image.png",
  },
  {
    icon: Wrench,
    title: "ER Service",
    desc: "Emergency app repair. We audit your Base44 app, find what's broken, and fix it fast.",
    href: "/services/er-service",
    accent: "orange",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/271d1c4e5_generated_image.png",
  },
  {
    icon: ShieldCheck,
    title: "Security Audit + Fix",
    desc: "Full security review of your app — RLS rules, backend functions, data exposure, and more.",
    href: "/services/security-audit",
    accent: "emerald",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/ac18b48c1_generated_image.png",
  },
  {
    icon: MonitorCheck,
    title: "Sentinel Pro",
    desc: "Premium 24/7 AI-powered security monitoring with real-time threat detection and alerts.",
    href: "/services/sentinel-pro",
    accent: "blue",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/d42e469f5_generated_image.png",
  },
  {
    icon: Heart,
    title: "KodeCare",
    desc: "Monthly support for development, fixes, and growth. Priority access and dedicated monthly capacity.",
    href: "/services/kodecare",
    accent: "pink",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/504a99e24_generated_image.png",
  },
  {
    icon: Briefcase,
    title: "Hire Me",
    desc: "Need a custom build? Bring your vision and I'll architect, build, and deliver it end-to-end.",
    href: "/services/hire-me",
    accent: "purple",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/369210951_generated_image.png",
  },
];

const accentMap = {
  red: { glow: "from-red-500/20", icon: "text-red-300", bg: "bg-red-500/15", border: "border-red-500/30" },
  orange: { glow: "from-orange-500/20", icon: "text-orange-300", bg: "bg-orange-500/15", border: "border-orange-500/30" },
  emerald: { glow: "from-emerald-500/20", icon: "text-emerald-300", bg: "bg-emerald-500/15", border: "border-emerald-500/30" },
  blue: { glow: "from-blue-500/20", icon: "text-blue-300", bg: "bg-blue-500/15", border: "border-blue-500/30" },
  pink: { glow: "from-pink-500/20", icon: "text-pink-300", bg: "bg-pink-500/15", border: "border-pink-500/30" },
  purple: { glow: "from-purple-500/20", icon: "text-purple-300", bg: "bg-purple-500/15", border: "border-purple-500/30" },
};

export default function ServicesShowcaseRedesigned() {
  return (
    <section className="relative py-20 lg:py-24 bg-white dark:bg-[#0a0e17] border-t border-slate-200 dark:border-white/5 overflow-hidden">
      {/* Ambient background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-600/8 rounded-full blur-[160px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader
          eyebrow={<><Sparkles className="w-3 h-3" /> Professional Services</>}
          titleStart="Expert Help"
          titleAccent="When You Need It"
          description="From 1-on-1 sessions to full custom builds — get professional support for your Base44 projects."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const colors = accentMap[service.accent];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, delay: i * 0.07 }}
              >
                <Link
                  to={service.href}
                  className={`group relative block h-full bg-white dark:bg-gradient-to-br dark:from-[#141b28] dark:to-[#0d121c] border ${colors.border} rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40`}
                >
                  {/* Top accent line on hover */}
                  <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${colors.glow.replace('from-', 'via-').replace('/20', '/60')} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                  {service.image && (
                    <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0a0e17]">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141b28] via-[#141b28]/30 to-transparent" />

                      {/* Floating icon badge */}
                      <div className={`absolute bottom-3 left-4 w-12 h-12 rounded-xl ${colors.bg} backdrop-blur-md border ${colors.border} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform`}>
                        <service.icon className={`w-5 h-5 ${colors.icon}`} />
                      </div>
                    </div>
                  )}

                  <div className="p-6">
                    <h3 className="text-slate-900 dark:text-white font-bold text-lg mb-2 group-hover:text-red-700 dark:group-hover:text-red-200 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed mb-5 line-clamp-3">{service.desc}</p>
                    <span className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${colors.icon} group-hover:gap-3 transition-all`}>
                      Learn More <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link to="/services">
            <Button className="bg-[#01091d] hover:bg-[#0a1a3a] dark:bg-red-600 dark:hover:bg-red-500 text-white px-8 py-6 text-sm font-bold uppercase tracking-wider rounded-lg shadow-lg shadow-red-600/30 hover:shadow-red-600/50 transition-all">
              View All Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}