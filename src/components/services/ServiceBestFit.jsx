import React from "react";
import { CheckCircle2 } from "lucide-react";

export default function ServiceBestFit({ title = "Best Fit For", items }) {
  return (
    <section className="py-16 hidden">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl font-bold text-white text-center mb-10">{title}</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {items.map((item, i) =>
          <div key={i} className="flex items-start gap-3 bg-[#161b22] border border-gray-800 rounded-lg px-5 py-4">
              <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
              <span className="text-gray-300 text-sm">{item}</span>
            </div>
          )}
        </div>
      </div>
    </section>);

}