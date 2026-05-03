import React from "react";
import { Button } from "@/components/ui/button";

export default function ServiceCTA({ headline, subheadline, buttons }) {
  return (
    <section className="py-20 relative overflow-hidden bg-white dark:bg-transparent">
      <div className="absolute inset-0 bg-gradient-to-br from-red-100/40 to-orange-100/30 dark:from-red-900/20 dark:to-orange-900/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">{headline}</h2>
          {subheadline && <p className="text-slate-700 dark:text-gray-300 text-lg mb-8">{subheadline}</p>}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {buttons.map((btn, i) => (
              <Button
                key={i}
                onClick={btn.onClick}
                className={i === 0
                  ? "bg-[#01091d] hover:bg-[#0a1a3a] dark:bg-red-600 dark:hover:bg-red-500 text-white px-8 py-6 text-base font-bold uppercase tracking-wide rounded-lg shadow-lg shadow-red-500/25"
                  : "border-red-500/60 bg-transparent text-slate-900 hover:bg-slate-100 hover:text-slate-900 dark:text-white dark:hover:bg-white/5 dark:hover:text-white px-8 py-6 text-base font-semibold rounded-lg border"
                }
              >
                {btn.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}