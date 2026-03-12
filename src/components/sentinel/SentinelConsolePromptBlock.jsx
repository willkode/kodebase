import React, { useState } from "react";
import { Copy, Check, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const CONSOLE_PROMPT = `Build a security monitoring dashboard called "Sentinel Console."

This app displays and manages security events from an intrusion detection system. It has the following pages and features:

1. Dashboard (home) A summary view showing:
   - Total open events by severity (CRITICAL, HIGH, MEDIUM, LOW) as colored stat cards
   - A list of monitored apps with their health status badge (CLEAN = green, WATCH = yellow, ALERT = red)
   - A feed of the 10 most recent unresolved SecurityEvents

2. Events Feed A full table/list of all SecurityEvents with:
   - Columns: Severity badge, App, Entity, Actor email, Threat Pattern, Confidence %, Detected At, Status
   - Filter bar: by severity, status (open/reviewing/resolved/ignored), app name, date range
   - Click any row to open a detail drawer/modal with all fields
   - In the detail view: buttons to mark as Resolved, Reviewing, or Ignored — with a notes input

3. Actor Management Two tabs:
   - Allowlisted Actors — table of trusted actors with app, email, role, reason. Add new allowlist entry inline.
   - Ignore Rules — table of active ignore rules with entity, event type, actor pattern, reason. Toggle active/inactive. Add new rule inline.

4. Monitored Apps A card grid of all monitored apps showing:
   - App name, owner email, health status badge, last scan time, active/inactive toggle
   - Click to expand: list of monitored entities, notes

5. Activity Log Table view of ActorActivityLog — actor, entity, event type, timestamp, flagged badge, linked SecurityEvent ID

Required Entities:

SecurityEvent:
- app_id, app_name, entity_name, event_type (create/update/delete/function_call), function_name
- actor_email, actor_user_id, actor_role, actor_ip
- payload_summary, raw_payload_json
- threat_pattern (Unauthorized Write, Suspicious Signup, Bulk Data Abuse, Admin Tampering, Backend Function Abuse, Schema Probing, Privilege Escalation, Cross-Tenant Drift)
- severity (LOW, MEDIUM, HIGH, CRITICAL)
- confidence_score (0-100)
- detected_at (datetime)
- resolved (boolean), resolved_at, resolution_notes
- owner_notified (boolean), notification_sent_at
- status (open, reviewing, resolved, ignored)

SecurityMonitoredApp:
- app_id, app_name, is_active (boolean), protected_entities_json, owner_email
- health_status (CLEAN, WATCH, ALERT), last_scan_at, notes

SecurityAllowlist:
- app_id, actor_email, actor_user_id, role, notes, is_active

SecurityIgnoreRule:
- app_id, rule_name, match_type (entity/actor/pattern/function), match_value, notes, is_active

ActorActivityLog:
- app_id, actor_email, actor_user_id, entity_name, event_type, timestamp, flagged (boolean), security_event_id

Design: Dark theme with #0a0e17 background. Red accent color. Terminal/cyber aesthetic. Use Saira Semi Condensed font. All text must have sufficient contrast.

Service Token Integration:

The app needs to accept data from an external service token. In the app settings, generate and expose a Service Token that allows external systems to write data to this app's entities.

Once enabled, the following entities should be writable via the service token (no user login required):

- SecurityEvent
- MonitoredApp
- AllowlistedActor
- IgnoreRule
- ActorActivityLog

The service token should be accessible from the app's Settings or API section so it can be copied and used by external integrations.`;

export default function SentinelConsolePromptBlock({ isUnlocked }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CONSOLE_PROMPT);
    setCopied(true);
    toast.success("Console prompt copied to clipboard!");
    setTimeout(() => setCopied(false), 3000);
  };

  if (!isUnlocked) {
    return (
      <div className="bg-[#0f1524] border border-white/10 rounded-xl overflow-hidden">
        <div className="relative">
          <div className="p-6 font-mono text-[11px] text-gray-500 leading-relaxed max-h-[150px] overflow-hidden select-none" style={{ filter: "blur(4px)" }}>
            {CONSOLE_PROMPT.slice(0, 400)}...
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f1524] via-[#0f1524]/80 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Lock className="w-8 h-8 text-gray-600" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0f1524] border border-white/10 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-6 py-3 bg-[#111827] border-b border-white/5">
        <span className="text-xs text-gray-400 font-mono">sentinel-console-prompt.txt</span>
        <Button size="sm" variant="ghost" onClick={handleCopy} className="text-gray-400 hover:text-white hover:bg-white/10 gap-2">
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          {copied ? "Copied!" : "Copy Prompt"}
        </Button>
      </div>
      <div className="p-6 font-mono text-[11px] sm:text-[12px] text-gray-300 leading-relaxed max-h-[400px] overflow-y-auto whitespace-pre-wrap">
        {CONSOLE_PROMPT}
      </div>
    </div>
  );
}