import React from "react";
import { motion } from "framer-motion";
import { Headphones, Wrench, ShieldCheck, MonitorCheck, Briefcase, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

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
  red: { border: "border-red-500/20", bg: "bg-red-500/10", text: "text-red-400", hoverBorder: "hover:border-red-500/40" },
  orange: { border: "border-orange-500/20", bg: "bg-orange-500/10", text: "text-orange-400", hoverBorder: "hover:border-orange-500/40" },
  emerald: { border: "border-emerald-500/20", bg: "bg-emerald-500/10", text: "text-emerald-400", hoverBorder: "hover:border-emerald-500/40" },
  blue: { border: "border-blue-500/20", bg: "bg-blue-500/10", text: "text-blue-400", hoverBorder: "hover:border-blue-500/40" },
  pink: { border: "border-pink-500/20", bg: "bg-pink-500/10", text: "text-pink-400", hoverBorder: "hover:border-pink-500/40" },
  purple: { border: "border-purple-500/20", bg: "bg-purple-500/10", text: "text-purple-400", hoverBorder: "hover:border-purple-500/40" },
};

export default function ServicesShowcase() {
  return (
    <section className="py-20 bg-[#0a0e17] border-t border-white/5">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 text-[10px] uppercase tracking-[0.25em] font-bold text-red-400 border border-red-500/30 bg-red-500/5 rounded-full mb-4">
            Professional Services
          </span>
          <h2
            className="text-3xl sm:text-4xl font-black uppercase mb-3"
            style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
          >
            <span className="text-white">Expert Help </span>
            <span className="text-red-500">When You Need It</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-lg mx-auto">
            From 1-on-1 sessions to full custom builds — get professional support for your Base44 projects.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, i) => {
            const colors = accentMap[service.accent];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Link
                  to={service.href}
                  className={`block h-full bg-[#111827] border ${colors.border} ${colors.hoverBorder} rounded-xl overflow-hidden transition-all hover:bg-[#151d2e] group`}
                >
                  {service.image && (
                    <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0a0e17]">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111827] to-transparent" />
                    </div>
                  )}
                  <div className="p-5">
                    <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center mb-4`}>
                      <service.icon className={`w-5 h-5 ${colors.text}`} />
                    </div>
                    <h3 className="text-white font-bold text-base mb-2">{service.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">{service.desc}</p>
                    <span className={`inline-flex items-center gap-1 text-xs font-semibold ${colors.text} group-hover:gap-2 transition-all`}>
                      Learn More <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Link to="/services">
            <Button className="bg-red-600 hover:bg-red-500 text-white px-6 py-5 font-bold uppercase tracking-wider rounded-lg shadow-lg shadow-red-500/25">
              View All Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}