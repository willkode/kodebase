import React from "react";
import { motion } from "framer-motion";
import { Webhook } from "lucide-react";

const ENDPOINTS = [
  { name: "ingestSecurityEvent", desc: "Validates required fields and creates a SecurityEvent record" },
  { name: "ingestMonitoredApp", desc: "Validates and creates a MonitoredApp record" },
  { name: "ingestActivityLog", desc: "Creates an ActorActivityLog record" },
  { name: "ingestAllowlistedActor", desc: "Creates an AllowlistedActor record" },
  { name: "ingestIgnoreRule", desc: "Creates an IgnoreRule record" },
];

export default function WebhookEndpoints() {
  return (
    <section className="py-20 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-2xl sm:text-3xl font-black uppercase text-center mb-4">
          <span className="text-white">Webhook </span>
          <span className="text-red-500">Endpoints</span>
        </h2>
        <p className="text-gray-400 text-center max-w-xl mx-auto mb-12">
          5 backend functions that accept external data via service role — no user login required.
        </p>
        <div className="space-y-3">
          {ENDPOINTS.map((ep, i) => (
            <motion.div
              key={ep.name}
              className="bg-[#0f1524] border border-white/5 rounded-lg p-4 flex items-start gap-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Webhook className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-white font-bold font-mono text-sm">{ep.name}</span>
                <p className="text-gray-400 text-xs mt-0.5">{ep.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}