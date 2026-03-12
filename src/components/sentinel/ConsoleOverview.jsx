import React from "react";
import { motion } from "framer-motion";
import { LayoutDashboard, List, Users, Monitor, Activity, Settings, Database, Globe, MousePointer } from "lucide-react";

const CONSOLE_ENTITIES = [
  { name: "SecurityEvent", fields: "severity, app, entity, actor_email, threat_pattern, confidence, detected_at, status, notes, ip_address, action_taken" },
  { name: "MonitoredApp", fields: "app_name, owner_email, health_status, last_scan, is_active, monitored_entities, notes" },
  { name: "AllowlistedActor", fields: "app, actor_email, role, reason, added_at" },
  { name: "IgnoreRule", fields: "entity, event_type, actor_pattern, reason, is_active, created_at" },
  { name: "ActorActivityLog", fields: "actor_email, entity, event_type, timestamp, is_flagged, security_event_id, metadata" },
];

const CONSOLE_PAGES = [
  { icon: LayoutDashboard, name: "Dashboard", desc: "4 severity stat cards, monitored apps health grid, 10 most recent open events" },
  { icon: List, name: "Events Feed", desc: "Full filterable table with detail modals, status updates, and notes" },
  { icon: Users, name: "Actor Management", desc: "Allowlisted actors and ignore rules with inline CRUD" },
  { icon: Monitor, name: "Monitored Apps", desc: "App cards with health badges, entity monitoring, and active toggles" },
  { icon: Activity, name: "Activity Log", desc: "Actor activity table with flagged badges and linked security events" },
  { icon: Settings, name: "API Settings", desc: "5 webhook endpoints with copy buttons, field docs, examples, and cURL" },
];

const USER_ACTIONS = [
  { area: "Security Events", actions: ["Resolve / Ignore / Escalate", "One-click add actor to allowlist", "Add ignore rule for future similar events", "View all activity from that actor"] },
  { area: "Monitored Apps", actions: ["Edit which entities are being watched", "Toggle app active/inactive"] },
  { area: "Allowlisted Actors", actions: ["Remove from allowlist", "View full event history"] },
  { area: "Ignore Rules", actions: ["Enable / disable a rule", "Delete a rule"] },
];

export default function ConsoleOverview() {
  return (
    <section className="py-20 border-t border-white/5">
      <div className="container mx-auto px-6">
        <h2 className="text-2xl sm:text-3xl font-black uppercase text-center mb-4">
          <span className="text-white">Sentinel </span>
          <span className="text-red-500">Console</span>
        </h2>
        <p className="text-gray-400 text-center max-w-xl mx-auto mb-16">
          A full security operations dashboard built with the Console prompt. Dark mode, professional density, mobile-responsive.
        </p>

        {/* Pages */}
        <div className="mb-16">
          <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
            <Globe className="w-5 h-5 text-red-400" /> 6 Console Pages
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CONSOLE_PAGES.map((page, i) => (
              <motion.div
                key={page.name}
                className="bg-[#0f1524] border border-white/5 rounded-xl p-5 hover:border-red-500/30 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <page.icon className="w-5 h-5 text-red-400 mb-3" />
                <h4 className="text-white font-bold text-sm mb-1">{page.name}</h4>
                <p className="text-gray-400 text-xs leading-relaxed">{page.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Entities */}
        <div className="mb-16">
          <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
            <Database className="w-5 h-5 text-red-400" /> 5 Data Entities
          </h3>
          <div className="space-y-3">
            {CONSOLE_ENTITIES.map((ent) => (
              <div key={ent.name} className="bg-[#0f1524] border border-white/5 rounded-lg p-4">
                <span className="text-red-400 font-bold font-mono text-sm">{ent.name}</span>
                <p className="text-gray-400 text-xs mt-1 font-mono">{ent.fields}</p>
              </div>
            ))}
          </div>
        </div>

        {/* User Actions */}
        <div>
          <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
            <MousePointer className="w-5 h-5 text-red-400" /> User Actions
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {USER_ACTIONS.map((group) => (
              <div key={group.area} className="bg-[#0f1524] border border-white/5 rounded-xl p-5">
                <h4 className="text-white font-bold text-sm mb-3">{group.area}</h4>
                <ul className="space-y-1.5">
                  {group.actions.map(a => (
                    <li key={a} className="flex items-start gap-2 text-gray-300 text-xs">
                      <span className="text-red-400 mt-0.5">→</span> {a}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}