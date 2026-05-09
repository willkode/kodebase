import React from "react";
import { Link } from "react-router-dom";
import { Package, ArrowRight, Check } from "lucide-react";

const FEATURES = [
  "Production-grade prompt engines",
  "Complete marketing systems",
  "Step-by-step setup guides",
];

export default function PLPackagesCTA() {
  return (
    <section className="border-t border-gray-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#161b22] to-[#0f1318] border border-gray-800 rounded-3xl p-8 md:p-12">
          {/* Background accent */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-5 rounded-full bg-red-500/10 border border-red-500/30">
                <Package className="w-3 h-3 text-red-400" />
                <span className="text-[11px] font-semibold text-red-300 tracking-widest uppercase">
                  Going Pro?
                </span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-4">
                Want pro-grade prompt systems?
              </h3>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-7">
                The Prompt Library is free. For complete, production-ready prompt engines built for shipping marketing systems, check out the Kode Marketing Engine packages.
              </p>
              <Link
                to="/services/prompt-packages"
                className="group inline-flex items-center gap-2 px-6 h-12 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/30 hover:shadow-red-600/50"
              >
                Browse Prompt Packages
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="space-y-3">
              {FEATURES.map((f) => (
                <div
                  key={f}
                  className="flex items-center gap-3 p-4 bg-white/5 border border-gray-800 rounded-xl"
                >
                  <div className="w-7 h-7 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-red-400" />
                  </div>
                  <span className="text-white font-medium text-sm md:text-base">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}