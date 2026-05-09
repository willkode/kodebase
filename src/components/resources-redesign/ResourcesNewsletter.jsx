import React from "react";
import { Mail, Check } from "lucide-react";

const PERKS = [
  "New articles delivered weekly",
  "Exclusive guides & build breakdowns",
  "No spam — unsubscribe anytime",
];

export default function ResourcesNewsletter() {
  return (
    <section className="border-t border-gray-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#161b22] to-[#0f1318] border border-gray-800 rounded-3xl p-8 md:p-12">
          {/* Background accent */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-5 rounded-full bg-red-500/10 border border-red-500/30">
                <Mail className="w-3 h-3 text-red-400" />
                <span className="text-[11px] font-semibold text-red-300 tracking-widest uppercase">
                  Newsletter
                </span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-4">
                Never miss a resource.
              </h3>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6">
                Get the latest guides, tutorials, and build breakdowns delivered straight to your inbox.
              </p>

              <form className="flex flex-col sm:flex-row gap-3 max-w-md">
                <input
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="flex-1 bg-[#0a0e17] border border-gray-800 hover:border-gray-700 rounded-xl px-4 h-12 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-red-500/60 focus:ring-2 focus:ring-red-500/20 transition-colors"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-6 h-12 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/30 hover:shadow-red-600/50"
                >
                  Subscribe
                </button>
              </form>
            </div>

            <div className="space-y-3">
              {PERKS.map((perk) => (
                <div
                  key={perk}
                  className="flex items-center gap-3 p-4 bg-white/5 border border-gray-800 rounded-xl"
                >
                  <div className="w-7 h-7 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-red-400" />
                  </div>
                  <span className="text-white font-medium text-sm md:text-base">{perk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}