import React from "react";
import { Mail, Copy, Zap, Shield } from "lucide-react";

const PERKS = [
  {
    icon: Copy,
    title: "Copy any prompt instantly",
    desc: "One email unlocks the entire library. Paste into Claude, Sonnet, Cursor, or Base44.",
  },
  {
    icon: Zap,
    title: "Get new prompts first",
    desc: "Subscribers get fresh prompts before anyone else, plus walkthroughs and examples.",
  },
  {
    icon: Shield,
    title: "No spam, ever",
    desc: "Real, useful builds and prompts. Unsubscribe in one click anytime.",
  },
];

export default function PLValueProp() {
  return (
    <section id="newsletter-value" className="border-b border-gray-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-red-500/10 border border-red-500/30">
            <Mail className="w-3 h-3 text-red-400" />
            <span className="text-[11px] font-semibold text-red-300 tracking-widest uppercase">
              Why subscribe
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-[1.1] mb-4">
            One email. Unlimited prompts. Forever.
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            The first time you copy a prompt, you'll be asked for your email. That's it. Every prompt — current and future — is yours.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PERKS.map((perk) => {
            const Icon = perk.icon;
            return (
              <div
                key={perk.title}
                className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 hover:border-red-500/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-red-400" />
                </div>
                <h3 className="text-white font-bold text-base mb-2">{perk.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{perk.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}