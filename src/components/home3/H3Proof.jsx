import React from "react";
import { Quote, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    quote: "Will fixed in 2 hours what my dev team couldn't fix in 2 weeks. App is finally live and the security holes are patched.",
    name: "Sarah M.",
    role: "SaaS Founder",
    color: "#00f0ff",
  },
  {
    quote: "Best $99 I ever spent. The Kode Session unblocked my project completely — Will showed me exactly how to prompt and what to build.",
    name: "Marcus T.",
    role: "Vibe Coder",
    color: "#b026ff",
  },
  {
    quote: "I thought I needed a full agency. I needed Will. Shipped my MVP in 3 weeks for a fraction of what others quoted.",
    name: "Priya K.",
    role: "Indie Founder",
    color: "#ff2d92",
  },
];

export default function H3Proof() {
  return (
    <section className="relative border-b border-cyan-500/20 bg-[#05060d]">
      <div className="relative max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="max-w-2xl mb-14">
          <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-cyan-400 mb-4 flex items-center gap-3">
            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
            VERIFIED_BUILDERS
          </div>
          <h2 className="font-h3 text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.05] mb-5">
            Real builders.
            <br />
            <span className="text-slate-500">Real results.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="relative p-7 bg-[#0a0e17] border flex flex-col"
              style={{
                borderColor: `${t.color}33`,
                clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
              }}
            >
              <Quote className="w-7 h-7 mb-4" style={{ color: `${t.color}66` }} />
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-slate-300 leading-relaxed mb-6 flex-1 text-sm">"{t.quote}"</p>
              <div className="pt-5 border-t" style={{ borderColor: `${t.color}33` }}>
                <div className="font-h3 font-bold text-white text-sm">{t.name}</div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase mt-1" style={{ color: t.color }}>
                  {t.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}