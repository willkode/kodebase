import React from "react";
import { Infinity as InfinityIcon, Zap, Library, ShieldCheck } from "lucide-react";

const PROPS = [
  {
    icon: InfinityIcon,
    title: "Unlimited credits",
    desc: "Use MVP Mapper, Code Review, Prompt Engine, Prompt Analyzer, and KodeAudit as much as you want. No monthly cap.",
  },
  {
    icon: Zap,
    title: "Priority access to new tools",
    desc: "Pro members get early access to upcoming features and Pro-only utilities the moment they ship.",
  },
  {
    icon: Library,
    title: "Premium prompt library",
    desc: "Pro-only prompts and templates from the KodeBase prompt vault — written by Will Kode.",
  },
  {
    icon: ShieldCheck,
    title: "Cancel anytime",
    desc: "Month-to-month, no contracts. Cancel and you keep Pro through the end of your billing cycle.",
  },
];

export default function PMValueProps() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What you get with Pro</h2>
          <p className="text-gray-400 text-base md:text-lg">
            Everything you already love about KodeBase — without the credit cap.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {PROPS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="p-6 rounded-2xl bg-[#161b22] border border-gray-800 hover:border-gray-700 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white mb-1.5">{p.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}