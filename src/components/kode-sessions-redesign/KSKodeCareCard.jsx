import React from "react";
import { Link } from "react-router-dom";
import { Heart, CheckCircle2, ArrowRight } from "lucide-react";

const PERKS = [
  "$50/hr (vs $75 — save 33%)",
  "10hr minimum/month",
  "Priority scheduling",
  "Dedicated weekly slots",
];

export default function KSKodeCareCard() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-2xl p-8 md:p-10 bg-gradient-to-br from-red-600/10 via-[#161b22] to-orange-600/5 border border-red-500/20 overflow-hidden">
            <div className="absolute top-0 right-0 w-72 h-72 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative grid md:grid-cols-[1fr_auto] gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-red-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">KodeCare</h3>
                  <span className="bg-red-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
                    Save 33%
                  </span>
                </div>
                <p className="text-gray-300 text-base leading-relaxed mb-5">
                  Building actively? Get ongoing monthly support with priority scheduling, dedicated weekly slots, and a reduced hourly rate.
                </p>
                <div className="grid sm:grid-cols-2 gap-x-5 gap-y-2 text-sm text-gray-300">
                  {PERKS.map((p) => (
                    <span key={p} className="inline-flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-400 shrink-0" />
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end gap-3 shrink-0 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-white tracking-tight">$50</span>
                  <span className="text-gray-400 text-base">/hr</span>
                </div>
                <p className="text-xs text-gray-500">10hr minimum/month</p>
                <Link
                  to="/services/kodecare"
                  className="group inline-flex items-center gap-2 px-5 h-11 bg-white/10 hover:bg-white/15 text-white text-sm font-semibold rounded-xl border border-white/20 hover:border-white/40 transition-all"
                >
                  Learn more
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}