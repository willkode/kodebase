import React from "react";
import { Link } from "react-router-dom";
import { Headphones, Wrench, ShieldCheck, MonitorCheck, Heart, Briefcase, Package, ArrowRight, Tag } from "lucide-react";
import { promptPackages } from "@/lib/promptPackages";

const SERVICES = [
  {
    icon: Briefcase,
    title: "Hire Me — Custom Base44 Build",
    price: "Custom",
    description: "Full-stack Base44 SaaS, AI app, or internal system — architected, built, and shipped end-to-end.",
    href: "/services/hire-me",
    accent: "text-red-400",
    bg: "bg-red-500/10",
    border: "group-hover:border-red-500/40",
  },
  {
    icon: Wrench,
    title: "ER Service — App Repair",
    price: "From $249",
    description: "Broken Base44 app? I diagnose, fix, and document everything. Same expert. Fast turnaround.",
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
    description: "RLS, auth, role enforcement, backend functions, data exposure — full review with every finding patched.",
    href: "/services/security-audit",
    accent: "text-green-400",
    bg: "bg-green-500/10",
    border: "group-hover:border-green-500/40",
  },
  {
    icon: Headphones,
    title: "Kode Sessions — Consulting",
    price: "From $99",
    description: "1-on-1 strategy and architecture review. Bring your stack, leave with a senior plan.",
    href: "/services/kode-sessions",
    accent: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "group-hover:border-blue-500/40",
  },
  {
    icon: MonitorCheck,
    title: "Sentinel Pro — 24/7 Monitoring",
    price: "Monthly",
    description: "Real-time security monitoring, alerts, and incident response for live Base44 apps.",
    href: "/services/sentinel-pro",
    accent: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "group-hover:border-purple-500/40",
    badge: "Popular",
  },
  {
    icon: Heart,
    title: "KodeCare — Ongoing Support",
    price: "Monthly retainer",
    description: "Monthly senior developer on retainer — bug fixes, optimizations, CRO, and feature work.",
    href: "/services/kodecare",
    accent: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "group-hover:border-pink-500/40",
  },
];

export default function V2WorkWithMe() {
  // Show top 3 prompt packages
  const featuredPackages = promptPackages.slice(0, 3);

  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-4">
              Hire Me — Base44 Expert Services
            </div>
            <h2 className="font-h2v2 text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-5">
              Built. Fixed. Audited. Shipped.
            </h2>
            <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
              Full-stack Base44 development, security audits, emergency repair, AI integrations, automations, and ongoing support — delivered by me, not subcontractors. Fixed pricing. No surprises.
            </p>
          </div>
        </div>

        {/* Services subhead */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px flex-1 bg-gray-800" />
          <span className="text-xs font-bold text-gray-400 tracking-widest uppercase">
            Services — done by me
          </span>
          <div className="h-px flex-1 bg-gray-800" />
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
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

        {/* Products subhead */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px flex-1 bg-gray-800" />
          <span className="text-xs font-bold text-gray-400 tracking-widest uppercase">
            Prompt Packages — install yourself
          </span>
          <div className="h-px flex-1 bg-gray-800" />
        </div>

        {/* Prompt packages grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredPackages.map((pkg) => (
            <Link
              key={pkg.slug}
              to={`/services/prompt-packages/${pkg.slug}`}
              className="group relative rounded-2xl bg-[#161b22] border border-gray-800 hover:border-red-500/40 transition-all duration-200 overflow-hidden hover:-translate-y-1"
            >
              {pkg.card_image && (
                <div className="aspect-[16/10] overflow-hidden bg-black">
                  <img
                    src={pkg.card_image}
                    alt={pkg.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Package className="w-3.5 h-3.5 text-red-400" />
                  {pkg.badge && (
                    <span className="text-[10px] font-bold text-red-400 tracking-widest uppercase">
                      {pkg.badge}
                    </span>
                  )}
                  {pkg.salePercent && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-green-400 tracking-widest uppercase">
                      <Tag className="w-3 h-3" />
                      {pkg.salePercent}% off
                    </span>
                  )}
                </div>
                <h3 className="font-h2v2 text-lg font-bold text-white leading-tight mb-2">
                  {pkg.name}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-4 line-clamp-2">
                  {pkg.tagline}
                </p>
                <div className="flex items-baseline justify-between">
                  <div className="flex items-baseline gap-2">
                    {pkg.salePrice ? (
                      <>
                        <span className="text-lg font-bold text-white">{pkg.salePriceLabel}</span>
                        <span className="text-sm text-gray-500 line-through">{pkg.priceLabel}</span>
                      </>
                    ) : (
                      <span className="text-lg font-bold text-white">{pkg.priceLabel}</span>
                    )}
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-400 group-hover:gap-2.5 transition-all">
                    Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Footer links */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/services">
            <button className="inline-flex items-center justify-center gap-2 px-6 h-12 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/30 hover:-translate-y-0.5 w-full sm:w-auto">
              See all services
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
          <Link to="/services/prompt-packages">
            <button className="inline-flex items-center justify-center gap-2 px-6 h-12 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/15 hover:border-white/30 transition-all w-full sm:w-auto">
              See all prompt packages
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}