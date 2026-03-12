import React, { useState } from "react";
import { Copy, Check, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const CONSOLE_PROMPT = `Build a security monitoring dashboard called "Sentinel Console."

This app displays and manages security events from an intrusion detection system with a dark mode, professional security operations center aesthetic.

Design Requirements:

- Dark slate/blue-gray color scheme (slate-950 background, slate-900 cards)
- Red/amber/orange/blue severity badges, green/yellow/red health status badges
- Smooth transitions, subtle shadows, professional data density
- Mobile-responsive with horizontal scroll tables
- Shared navigation layout with 6 pages

Entities:

SecurityEvent - severity (CRITICAL/HIGH/MEDIUM/LOW), app, entity, actor_email, threat_pattern, confidence (number 0-100), detected_at (datetime), status (open/reviewing/resolved/ignored), notes, ip_address, action_taken

MonitoredApp - app_name, owner_email, health_status (CLEAN/WATCH/ALERT), last_scan (datetime), is_active (boolean), monitored_entities (array of strings), notes

AllowlistedActor - app, actor_email, role, reason, added_at (datetime)

IgnoreRule - entity, event_type, actor_pattern, reason, is_active (boolean), created_at (datetime)

ActorActivityLog - actor_email, entity, event_type, timestamp (datetime), is_flagged (boolean), security_event_id, metadata (object)

Pages:

Dashboard (/Dashboard as home) - 4 stat cards showing open event counts by severity (CRITICAL/HIGH/MEDIUM/LOW) with colored icons, card grid of monitored apps with health badges, feed of 10 most recent open SecurityEvents

Events Feed (/EventsFeed) - Full table with severity badge, app, entity, actor, threat pattern, confidence %, detected at, status columns. Filter bar with search, severity dropdown, status dropdown, app text filter. Click row opens detail modal with all fields, update status buttons (Resolved/Reviewing/Ignored), notes textarea

Actor Management (/ActorManagement) - Two tabs: "Allowlisted Actors" table (app, email, role, reason, added date) with inline add form and delete buttons; "Ignore Rules" table (entity, event type, actor pattern, reason, created, active toggle) with inline add form and delete buttons

Monitored Apps (/MonitoredApps) - Card grid showing app name, owner, health badge, last scan, active/inactive toggle. Click to expand shows monitored entities as badges and notes section

Activity Log (/ActivityLog) - Table of actor, entity, event type, timestamp, flagged badge, linked security event ID with external link icon to Events Feed

API Settings (/APISettings) - Documentation page showing 5 webhook endpoints with endpoint URLs, copy buttons, tabs for Fields/Example/cURL for each endpoint

Components:

Layout.jsx - header with Shield icon + "Sentinel Console", nav tabs for all 6 pages
SeverityBadge.jsx - CRITICAL (red, Zap icon), HIGH (amber, AlertTriangle), MEDIUM (orange, AlertCircle), LOW (blue, Info)
StatusBadge.jsx - supports event status (open/reviewing/resolved/ignored) and health status (CLEAN/WATCH/ALERT)
EventDetailModal.jsx - dialog showing all event details with action buttons to change status

Backend Functions (webhook endpoints using service role):

ingestSecurityEvent.js - validates required fields, creates SecurityEvent
ingestMonitoredApp.js - validates, creates MonitoredApp
ingestActivityLog.js - creates ActorActivityLog
ingestAllowlistedActor.js - creates AllowlistedActor
ingestIgnoreRule.js - creates IgnoreRule

All functions use base44.asServiceRole for unauthenticated external access.

User Actions Required:

On Security Events (from Events Feed or Event Detail Modal):
- Resolve / Ignore / Escalate an event
- Add actor to allowlist (one click from the event)
- Add ignore rule (so future similar events skip alerting)
- View all activity from that actor

On Monitored Apps page:
- Edit which entities are being watched

On Allowlisted Actors:
- Remove from allowlist
- View their full event history

On Ignore Rules:
- Enable / disable a rule
- Delete a rule`;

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