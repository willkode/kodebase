import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, HelpCircle } from "lucide-react";

export default function SHGuide({ pairs }) {
  return (
    <section id="compare" className="border-b border-gray-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              Find your fit
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
              Which service is right for you?
            </h2>
          </div>

          <div className="space-y-2.5">
            {pairs.map((g) => (
              <Link
                to={g.path}
                key={g.need}
                className="group flex items-center justify-between gap-4 bg-[#161b22] border border-gray-800 hover:border-red-500/50 rounded-xl px-5 py-4 transition-all hover:-translate-y-0.5"
              >
                <span className="text-gray-200 text-sm md:text-base">{g.need}</span>
                <span className="text-red-400 font-semibold text-sm inline-flex items-center gap-1.5 shrink-0 group-hover:gap-2 transition-all whitespace-nowrap">
                  {g.answer}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}