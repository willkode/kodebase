import React from "react";
import { Link } from "react-router-dom";
import { Headphones, Wrench, ShieldCheck, MonitorCheck, Heart, Briefcase, ArrowRight } from "lucide-react";

const SERVICES = [
  {
    icon: Headphones,
    title: "Kode Sessions",
    price: "From $99",
    description: "1-on-1 expert sessions. Bring your problem, leave with a fix.",
    href: "/services/kode-sessions",
    accent: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "group-hover:border-blue-500/40",
  },
  {
    icon: Wrench,
    title: "ER Service",
    price: "From $249",
    description: "Emergency app repair when everything is broken and you need it fixed now.",
    href: "/services/er-service",
    accent: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "group-hover:border-orange-500/40",
    badge: "Urgent",
  },
  {
    icon: ShieldCheck,
    title: "Security Audit + Fix",
    price: "From $499",
    description: "Full RLS, auth, and code security review with all findings patched.",
    href: "/services/security-audit",
    accent: "text-green-400",
    bg: "bg-green-500/10",
    border: "group-hover:border-green-500/40",
  },
  {
    icon: MonitorCheck,
    title: "Sentinel Pro",
    price: "Monthly",
    description: "24/7 security monitoring, alerts, and incident response for your live app.",
    href: "/services/sentinel-pro",
    accent: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "group-hover:border-purple-500/40",
    badge: "Popular",
  },
  {
    icon: Heart,
    title: "KodeCare",
    price: "Monthly retainer",
    description: "Ongoing monthly support — bug fixes, tweaks, peace of mind.",
    href: "/services/kodecare",
    accent: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "group-hover:border-pink-500/40",
  },
  {
    icon: Briefcase,
    title: "Hire Me",
    price: "Custom",
    description: "Custom project work. From idea to shipped app, end-to-end.",
    href: "/services/hire-me",
    accent: "text-red-400",
    bg: "bg-red-500/10",
    border: "group-hover:border-red-500/40",
  },
];

export default function V2Services() {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-4">
              Services
            </div>
            <h2 className="font-h2v2 text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-5">
              Pick the help you need.
            </h2>
            <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
              Six clear services. Transparent pricing. No agency runaround.
            </p>
          </div>
          <Link to="/services" className="hidden md:inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-semibold text-sm">
            View all services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.title}
                to={service.href}
                className={`group relative p-7 rounded-2xl bg-[#161b22] border border-gray-800 ${service.border} transition-all duration-200 hover:-translate-y-1`}
              >
                {service.badge && (
                  <div className="absolute top-5 right-5 text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded-full bg-red-500/15 text-red-300 border border-red-500/30">
                    {service.badge}
                  </div>
                )}
                <div className={`w-12 h-12 rounded-xl ${service.bg} flex items-center justify-center mb-5`}>
                  <Icon className={`w-6 h-6 ${service.accent}`} />
                </div>
                <div className="flex items-baseline justify-between mb-2 gap-3">
                  <h3 className="font-h2v2 text-xl font-bold text-white">{service.title}</h3>
                  <span className="text-xs text-gray-500 font-medium shrink-0">{service.price}</span>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed mb-5">{service.description}</p>
                <div className={`inline-flex items-center gap-1.5 text-sm font-semibold ${service.accent} group-hover:gap-2.5 transition-all`}>
                  Learn more
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 md:hidden text-center">
          <Link to="/services" className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-semibold text-sm">
            View all services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}