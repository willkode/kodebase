import React from "react";
import { Button } from "@/components/ui/button";

export default function ServiceCTA({ headline, subheadline, buttons }) {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 to-orange-900/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase text-white mb-4">{headline}</h2>
          {subheadline && <p className="text-gray-300 text-lg mb-8">{subheadline}</p>}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {buttons.map((btn, i) => (
              <Button
                key={i}
                onClick={btn.onClick}
                className={i === 0
                  ? "bg-red-600 hover:bg-red-500 text-white px-8 py-6 text-base font-bold uppercase tracking-wider rounded-lg shadow-lg shadow-red-500/25"
                  : "border border-red-500/60 bg-transparent text-white hover:bg-red-500/10 px-8 py-6 text-base font-bold uppercase tracking-wider rounded-lg"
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