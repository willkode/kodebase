import React from "react";
import { motion } from "framer-motion";

const SENSITIVE_ENTITIES = [
  "User", "Settings", "Config", "Permissions", "Roles", "Admins", "APIKeys", "Integrations", "Billing", "FeatureFlags"
];

const SENSITIVE_FIELDS = [
  "role", "is_admin", "permissions", "tenant_id", "company_id", "owner_id", "created_by", "access_level", "plan", "billing_status"
];

const BULK_THRESHOLDS = [
  "10+ records in 5 minutes in one entity",
  "20+ records in 5 minutes across the app",
  "Repeated calls to sensitive backend functions"
];

const SCHEMA_PROBING = [
  "Junk values: test, asdf, 123, null, undefined, xxx",
  "Many blank required fields",
  "Malformed types or repeated placeholders",
  "Obvious exploratory payloads"
];

export default function SensitiveTargets() {
  return (
    <section className="py-20 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-5xl">
        <h2 className="text-2xl sm:text-3xl font-black uppercase text-center mb-12">
          <span className="text-white">Detection </span>
          <span className="text-red-500">Rules</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Sensitive Entities */}
          <motion.div
            className="bg-[#0f1524] border border-white/5 rounded-xl p-6"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          >
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">High-Risk Entities</h3>
            <p className="text-gray-400 text-xs mb-3">These entities are treated as high-risk by default:</p>
            <div className="flex flex-wrap gap-2">
              {SENSITIVE_ENTITIES.map(e => (
                <span key={e} className="px-2.5 py-1 bg-red-500/10 border border-red-500/20 rounded text-red-400 text-[11px] font-mono font-bold">{e}</span>
              ))}
            </div>
          </motion.div>

          {/* Sensitive Fields */}
          <motion.div
            className="bg-[#0f1524] border border-white/5 rounded-xl p-6"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }}
          >
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Escalation Fields</h3>
            <p className="text-gray-400 text-xs mb-3">Edits to these fields are treated as escalation indicators:</p>
            <div className="flex flex-wrap gap-2">
              {SENSITIVE_FIELDS.map(f => (
                <span key={f} className="px-2.5 py-1 bg-orange-500/10 border border-orange-500/20 rounded text-orange-400 text-[11px] font-mono font-bold">{f}</span>
              ))}
            </div>
          </motion.div>

          {/* Bulk Thresholds */}
          <motion.div
            className="bg-[#0f1524] border border-white/5 rounded-xl p-6"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          >
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Bulk Activity Thresholds</h3>
            <ul className="space-y-2">
              {BULK_THRESHOLDS.map(t => (
                <li key={t} className="flex items-start gap-2 text-gray-300 text-xs">
                  <span className="text-yellow-400 mt-0.5">•</span> {t}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Schema Probing */}
          <motion.div
            className="bg-[#0f1524] border border-white/5 rounded-xl p-6"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
          >
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Schema Probing Rules</h3>
            <ul className="space-y-2">
              {SCHEMA_PROBING.map(s => (
                <li key={s} className="flex items-start gap-2 text-gray-300 text-xs">
                  <span className="text-blue-400 mt-0.5">•</span> {s}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}