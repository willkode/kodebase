import React from "react";
import { Link } from "react-router-dom";
import { Headphones, Wrench, ShieldCheck, MonitorCheck, Heart, Briefcase, ArrowRight } from "lucide-react";

const SERVICES = [
  { icon: Headphones, name: "Kode Sessions", price: "FROM $99", desc: "1-on-1 sessions. Bring your problem, leave with a fix.", href: "/services/kode-sessions", color: "#00f0ff" },
  { icon: Wrench, name: "ER Service", price: "FROM $249", desc: "Emergency app repair when everything is broken.", href: "/services/er-service", color: "#ff3355", badge: "URGENT" },
  { icon: ShieldCheck, name: "Security Audit", price: "FROM $499", desc: "Full RLS, auth, and code review with fixes patched.", href: "/services/security-audit", color: "#39ff14" },
  { icon: MonitorCheck, name: "Sentinel Pro", price: "MONTHLY", desc: "24/7 security monitoring + incident response.", href: "/services/sentinel-pro", color: "#b026ff", badge: "POPULAR" },
  { icon: Heart, name: "KodeCare", price: "RETAINER", desc: "Monthly support — bug fixes, tweaks, peace of mind.", href: "/services/kodecare", color: "#ff2d92" },
  { icon: Briefcase, name: "Hire Me", price: "CUSTOM", desc: "Custom project work. From idea to shipped, end-to-end.", href: "/services/hire-me", color: "#00f0ff" },
];

export default function H3Services() {
  return (
    <section className="relative border-b border-cyan-500/20 bg-[#05060d]">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(176,38,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(176,38,255,0.06) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="relative max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-fuchsia-400 mb-4 flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-fuchsia-500 rounded-full animate-pulse" />
              WORK_WITH_ME
            </div>
            <h2 className="font-h3 text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.05] mb-5">
              Pick your loadout.
            </h2>
            <p className="font-h3 text-lg text-slate-400 leading-relaxed">
              Six clear services. Real prices. No agency runaround.
            </p>
          </div>
          <Link to="/services" className="hidden md:inline-flex font-mono items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-cyan-300 hover:text-cyan-200">
            ALL_SERVICES <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.name}
                to={s.href}
                className="group relative block p-7 bg-[#0a0e17] border transition-all hover:-translate-y-1"
                style={{
                  borderColor: `${s.color}33`,
                  clipPath: "polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px))",
                }}
              >
                {/* Hover glow border via inline */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{ boxShadow: `inset 0 0 0 1px ${s.color}99, 0 0 30px ${s.color}33` }}
                />

                {s.badge && (
                  <div
                    className="absolute top-5 right-5 font-mono text-[9px] font-bold tracking-[0.2em] uppercase px-2 py-1"
                    style={{
                      color: s.color,
                      borderColor: `${s.color}66`,
                      border: "1px solid",
                      backgroundColor: `${s.color}15`,
                    }}
                  >
                    {s.badge}
                  </div>
                )}

                <div
                  className="relative w-12 h-12 flex items-center justify-center mb-5 border"
                  style={{
                    borderColor: `${s.color}66`,
                    backgroundColor: `${s.color}15`,
                    boxShadow: `inset 0 0 20px ${s.color}22`,
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: s.color }} />
                </div>

                <div className="relative flex items-baseline justify-between gap-3 mb-2">
                  <h3 className="font-h3 text-xl font-bold text-white">{s.name}</h3>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase shrink-0" style={{ color: s.color }}>
                    {s.price}
                  </span>
                </div>
                <p className="relative text-sm text-slate-400 leading-relaxed mb-5">{s.desc}</p>
                <div
                  className="relative inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.2em] uppercase group-hover:gap-2.5 transition-all"
                  style={{ color: s.color }}
                >
                  ENGAGE <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 md:hidden text-center">
          <Link to="/services" className="font-mono inline-flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-cyan-300">
            ALL_SERVICES <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}