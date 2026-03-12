import React from "react";
import { motion } from "framer-motion";
import { Mail, Clock, Shield, Brain, AlertTriangle, Zap } from "lucide-react";

const ACTION_RULES = [
  { icon: Zap, title: "Real-Time Classification", desc: "Every event is immediately inspected, compared against known safe memory, classified by severity, and logged — no approval needed." },
  { icon: Mail, title: "Instant Email Alerts", desc: "HIGH and CRITICAL events trigger an immediate email alert to the app owner with full event details and recommended actions." },
  { icon: Clock, title: "Daily Digest", desc: "Every day at 8:00 AM Central, a summary email includes total events by severity, unresolved threats, and overall health status (CLEAN / WATCH / ALERT)." },
  { icon: Shield, title: "Allowlist Enforcement", desc: "Trusted actors (allowlisted emails, admin roles, safe patterns, approved IPs) are recognized automatically. Unknown or malformed actors are flagged." },
  { icon: Brain, title: "Persistent Memory", desc: "Sentinel remembers allowlists, safe IPs, ignore rules, monitored app registries, and last scan timestamps across sessions." },
  { icon: AlertTriangle, title: "Console Integration", desc: "Before activation, Sentinel requests the Console App ID and webhook endpoints to push all event data, alerts, and digest records." },
];

export default function SuperAgentFeatures() {
  return (
    <section className="py-20 border-t border-white/5">
      <div className="container mx-auto px-6">
        <h2 className="text-2xl sm:text-3xl font-black uppercase text-center mb-4">
          <span className="text-white">Super Agent </span>
          <span className="text-red-500">Capabilities</span>
        </h2>
        <p className="text-gray-400 text-center max-w-xl mx-auto mb-12">
          How the Sentinel Super Agent processes, classifies, and responds to every security event.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACTION_RULES.map((item, i) => (
            <motion.div
              key={item.title}
              className="bg-[#0f1524] border border-white/5 rounded-xl p-5 hover:border-red-500/30 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <item.icon className="w-6 h-6 text-red-400 mb-3" />
              <h3 className="text-white font-bold text-sm mb-2">{item.title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}