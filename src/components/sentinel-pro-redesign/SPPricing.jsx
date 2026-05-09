import React from "react";
import { CheckCircle2, ArrowRight, Shield } from "lucide-react";

const FEATURES = [
  "Full security audit of your app",
  "Custom Sentinel agent setup",
  "Console app configured for you",
  "Protected entities defined",
  "Entity automations wired up",
  "Allowlists & ignore rules set",
  "Email alerts configured",
  "All security issues fixed",
];

export default function SPPricing({ onBuy }) {
  return (
    <section id="pricing" className="border-b border-gray-800/50 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            Pricing
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
            One package. Everything done.
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            One flat fee. No subscriptions. No add-ons.
          </p>
        </div>

        <div className="max-w-md mx-auto">
          <div className="relative flex flex-col rounded-2xl p-7 bg-gradient-to-b from-red-500/10 to-[#161b22] border-2 border-red-500/40 transition-all hover:-translate-y-0.5">
            <span className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider">
              All-in-one
            </span>

            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <Shield className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg leading-tight">Sentinel Pro Package</h3>
                <p className="text-gray-500 text-xs">Setup + audit + hardening</p>
              </div>
            </div>

            <div className="mb-6">
              <span className="text-5xl font-bold text-white tracking-tight">$250</span>
              <span className="text-gray-500 text-sm ml-2">one-time fee</span>
            </div>

            <ul className="space-y-2.5 mb-7 flex-1">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-gray-300 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={onBuy}
              className="group w-full inline-flex items-center justify-center gap-2 h-12 font-semibold rounded-xl transition-all bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/30"
            >
              Order Sentinel Pro
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        <div className="mt-8 max-w-md mx-auto bg-blue-500/10 border border-blue-500/20 rounded-xl px-5 py-3.5 text-center">
          <p className="text-blue-200 text-sm">
            After payment, you'll schedule a 30-minute kickoff call.
          </p>
        </div>
      </div>
    </section>
  );
}