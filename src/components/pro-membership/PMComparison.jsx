import React from "react";
import { Check, X } from "lucide-react";

const ROWS = [
  { label: "Monthly credits", free: "50 / month", pro: "Unlimited" },
  { label: "MVP Mapper", free: true, pro: true },
  { label: "Code Review (AI)", free: true, pro: true },
  { label: "Prompt Engine & Analyzer", free: true, pro: true },
  { label: "KodeAudit (RLS + security)", free: true, pro: true },
  { label: "Premium prompt library", free: false, pro: true },
  { label: "Early access to new tools", free: false, pro: true },
  { label: "Priority support", free: false, pro: true },
];

function Cell({ value, accent }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-500/15 border border-green-500/30">
        <Check className={`w-3.5 h-3.5 ${accent ? "text-green-300" : "text-green-400"}`} />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/5 border border-gray-700">
        <X className="w-3.5 h-3.5 text-gray-500" />
      </span>
    );
  }
  return <span className="text-sm text-gray-200 font-medium">{value}</span>;
}

export default function PMComparison() {
  return (
    <section className="py-16 bg-[#0d1117]">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Free vs Pro</h2>
          <p className="text-gray-400">Same tools. No credit cap.</p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-gray-800 bg-[#161b22]">
          {/* Header */}
          <div className="grid grid-cols-[1.4fr,1fr,1fr] border-b border-gray-800">
            <div className="p-4 md:p-5 text-xs uppercase tracking-wider text-gray-500 font-semibold">
              Feature
            </div>
            <div className="p-4 md:p-5 text-center border-l border-gray-800">
              <div className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-1">Free</div>
              <div className="text-white font-bold">$0</div>
            </div>
            <div className="p-4 md:p-5 text-center border-l border-red-500/30 bg-gradient-to-b from-red-600/15 to-orange-600/5">
              <div className="text-xs uppercase tracking-wider text-red-400 font-semibold mb-1">Pro</div>
              <div className="text-white font-bold">$15<span className="text-sm font-normal text-gray-400">/mo</span></div>
            </div>
          </div>

          {/* Rows */}
          {ROWS.map((row, i) => (
            <div
              key={row.label}
              className={`grid grid-cols-[1.4fr,1fr,1fr] ${i !== ROWS.length - 1 ? "border-b border-gray-800/70" : ""}`}
            >
              <div className="p-4 md:p-5 text-sm text-gray-200">{row.label}</div>
              <div className="p-4 md:p-5 flex items-center justify-center border-l border-gray-800">
                <Cell value={row.free} />
              </div>
              <div className="p-4 md:p-5 flex items-center justify-center border-l border-red-500/20 bg-red-500/[0.03]">
                <Cell value={row.pro} accent />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}