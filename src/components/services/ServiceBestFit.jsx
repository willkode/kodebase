import React from "react";
import { CheckCircle2 } from "lucide-react";

export default function ServiceBestFit({ title = "Best Fit For", items }) {
  return (
    <section className="py-16 bg-white dark:bg-transparent">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-10">{title}</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {items.map((item, i) => (
            <div key={i} className="flex items-start gap-3 bg-white dark:bg-[#161b22] border border-slate-200 dark:border-gray-800 rounded-lg px-5 py-4 shadow-sm dark:shadow-none">
              <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
              <span className="text-slate-700 dark:text-gray-300 text-sm">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}