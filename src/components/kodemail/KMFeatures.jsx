import React from "react";
import { Check } from "lucide-react";
import { KODEMAIL_FEATURES } from "@/lib/kodemail";

export default function KMFeatures() {
  return (
    <section className="py-16 border-b border-gray-800/50">
      <div className="container mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
          Everything You Need in One Inbox
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {KODEMAIL_FEATURES.map((f) => (
            <div
              key={f}
              className="flex items-start gap-3 bg-[#111827] border border-gray-800 rounded-xl p-4"
            >
              <Check className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <span className="text-gray-300 text-sm leading-relaxed">{f}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}