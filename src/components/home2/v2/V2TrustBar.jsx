import React from "react";
import { Award, Code2, Users, Zap } from "lucide-react";

const STATS = [
  { icon: Code2, value: "20+", label: "Years Building Production Apps" },
  { icon: Zap, value: "500+", label: "Apps Shipped" },
  { icon: Users, value: "15+", label: "Years in Marketing" },
  { icon: Award, value: "Base44", label: "Certified Expert" },
];

export default function V2TrustBar() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1300px] mx-auto px-6 py-10 md:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex items-center gap-4 md:justify-center">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <div className="font-h2v2 text-2xl md:text-3xl font-bold text-white tracking-tight leading-none">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-gray-500 mt-1">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}