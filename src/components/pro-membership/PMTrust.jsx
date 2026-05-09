import React from "react";
import { ShieldCheck, Code2, Users } from "lucide-react";

const STATS = [
  { icon: Code2, value: "30+ yrs", label: "Real developer experience behind every tool" },
  { icon: Users, value: "Built for builders", label: "Used by indie founders shipping with AI" },
  { icon: ShieldCheck, value: "Square-secured", label: "Every payment encrypted and PCI-compliant" },
];

export default function PMTrust() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="rounded-2xl border border-gray-800 bg-[#161b22] p-6 md:p-8">
          <div className="grid sm:grid-cols-3 gap-6">
            {STATS.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white/5 border border-gray-700 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-red-400" />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-base leading-tight">{s.value}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-6 pt-6 border-t border-gray-800/70 text-center text-sm text-gray-400">
            Built and maintained by <span className="text-white font-medium">Will Kode</span>, a 30-year developer. Pro members use the exact same tools Will uses to plan, ship, and audit his own apps.
          </div>
        </div>
      </div>
    </section>
  );
}