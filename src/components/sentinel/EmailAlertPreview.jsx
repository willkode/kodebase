import React from "react";
import { motion } from "framer-motion";

export default function EmailAlertPreview() {
  return (
    <section className="py-20 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-2xl sm:text-3xl font-black uppercase text-center mb-12">
          <span className="text-white">Alert </span>
          <span className="text-red-500">Format</span>
        </h2>

        <motion.div
          className="bg-[#0f1524] border border-white/5 rounded-xl overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="px-5 py-3 bg-[#111827] border-b border-white/5">
            <span className="text-xs text-gray-400 font-mono">Email Alert Template</span>
          </div>
          <div className="p-6 font-mono text-xs text-gray-300 leading-relaxed whitespace-pre-wrap">{`🚨 [SEVERITY] Intrusion Detected — [App Name]

Entity: [entity_name]
Actor: [email or "unauthenticated"]
Event: [create/update/delete/function_call]
Time: [timestamp]
App: [app_name]
Payload: [key fields]

Threat Pattern: [pattern]
Confidence: [0-100]
Recommended Action: [specific next step]

— Sentinel`}</div>
        </motion.div>

        <div className="mt-8 grid sm:grid-cols-3 gap-4">
          <div className="bg-[#0f1524] border border-white/5 rounded-lg p-4 text-center">
            <div className="text-red-400 font-bold text-sm mb-1">CRITICAL / HIGH</div>
            <p className="text-gray-400 text-xs">Immediate email alert</p>
          </div>
          <div className="bg-[#0f1524] border border-white/5 rounded-lg p-4 text-center">
            <div className="text-yellow-400 font-bold text-sm mb-1">MEDIUM</div>
            <p className="text-gray-400 text-xs">Included in daily digest</p>
          </div>
          <div className="bg-[#0f1524] border border-white/5 rounded-lg p-4 text-center">
            <div className="text-blue-400 font-bold text-sm mb-1">LOW</div>
            <p className="text-gray-400 text-xs">Logged only</p>
          </div>
        </div>
      </div>
    </section>
  );
}