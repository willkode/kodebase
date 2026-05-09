import React from "react";
import { CheckCircle2 } from "lucide-react";

export default function ERChecklist({ items }) {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            14-point inspection
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
            What I check.
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            A thorough sweep across UX, code, security, and performance — nothing slips through.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 bg-[#161b22] border border-gray-800 hover:border-gray-700 rounded-xl p-4 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-white font-semibold text-sm mb-0.5">{item.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}