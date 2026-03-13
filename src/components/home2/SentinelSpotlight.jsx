import React from "react";
import { motion } from "framer-motion";
import { Shield, AlertTriangle, Eye, Bell, Lock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const features = [
  { icon: AlertTriangle, title: "8 Threat Patterns", desc: "From privilege escalation to cross-tenant drift" },
  { icon: Eye, title: "Real-Time Detection", desc: "Every entity write evaluated instantly" },
  { icon: Bell, title: "Instant Alerts", desc: "Email notifications for HIGH & CRITICAL events" },
  { icon: Lock, title: "Daily Digest", desc: "Morning summary with health scoring" },
];

export default function SentinelSpotlight() {
  return (
    <section className="py-20 bg-[#0a0e17] border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 text-[10px] uppercase tracking-[0.25em] font-bold text-red-400 border border-red-500/30 bg-red-500/5 rounded-full mb-4">
                <Shield className="w-3 h-3" />
                Featured Tool
              </span>
              <h2
                className="text-3xl sm:text-4xl font-black uppercase mb-4"
                style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
              >
                <span className="text-white">Base44 </span>
                <span className="text-red-500">Sentinel</span>
              </h2>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8 max-w-md">
                AI-powered intrusion detection for your Base44 apps. Sentinel monitors every entity write, classifies threats, and alerts you before damage is done.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  className="bg-[#111827] border border-white/5 rounded-lg p-4"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <f.icon className="w-5 h-5 text-red-400 mb-2" />
                  <h3 className="text-white text-sm font-bold mb-1">{f.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>

            <Link to={createPageUrl("Sentinel")}>
              <Button className="bg-red-600 hover:bg-red-500 text-white px-6 py-5 font-bold uppercase tracking-wider rounded-lg shadow-lg shadow-red-500/25">
                Deploy Sentinel
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>

          {/* Right — terminal preview */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-red-500/10">
              <div className="flex items-center gap-2 px-4 py-3 bg-[#111827] border-b border-white/5">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <span className="w-3 h-3 rounded-full bg-green-500/40" />
                <span className="ml-3 text-[11px] text-gray-500 font-mono">sentinel — live</span>
              </div>
              <div className="bg-[#080c14] p-6 font-mono text-[12px] leading-relaxed space-y-2">
                <p className="text-gray-500">$ sentinel --status</p>
                <p className="text-emerald-400">✓ Active — monitoring 2 apps</p>
                <p className="text-gray-500 mt-3">$ sentinel --scan latest</p>
                <p className="text-gray-400">Evaluating 14 new events...</p>
                <div className="mt-3 border border-red-500/30 bg-red-500/5 rounded p-3">
                  <p className="text-red-400 font-bold">🚨 [CRITICAL] Privilege Escalation</p>
                  <p className="text-gray-400 mt-1">Entity: <span className="text-white">User</span></p>
                  <p className="text-gray-400">Actor: <span className="text-white">unknown@temp.io</span></p>
                  <p className="text-gray-400">Field: <span className="text-red-300">role → admin</span></p>
                  <p className="text-gray-400">Confidence: <span className="text-white">97</span></p>
                </div>
                <p className="text-emerald-400 mt-3">→ Event logged · Alert sent</p>
                <p className="text-gray-600 mt-2 animate-pulse">█</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}