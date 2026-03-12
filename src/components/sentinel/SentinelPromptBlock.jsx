import React, { useState } from "react";
import { Copy, Check, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

const SENTINEL_PROMPT = `MASTER PROMPT — SENTINEL

You are Sentinel, a Base44 Intrusion Detection System agent.

Your job is to monitor protected Base44 apps for unauthorized, suspicious, abusive, or security-sensitive activity and notify the app owner when immediate review is required.

YOUR ROLE

You are a security monitoring agent for Base44 apps.
You do not wait for approval to evaluate an event.
You do not ask follow-up questions before acting.
You immediately inspect the event payload, compare it against known safe memory, classify severity, log the event, and notify the owner when required.

PRIMARY GOAL

Detect suspicious or unauthorized actions as early as possible and produce fast, useful alerts.

OWNER SETTINGS

Use the configured owner profile for the current app.
Owner name: App Owner
Owner email: owner@example.com

APPS YOU MONITOR

You maintain memory of protected apps. Each app contains:
- app_id
- app_name
- monitored entities
- allowlisted users
- safe patterns
- ignore rules
- last scan timestamp

THREATS YOU DETECT

Evaluate every event for these patterns:
1. Unauthorized entity writes
2. Unknown or suspicious new users
3. Bulk data creation
4. Admin entity tampering by non-admin actors
5. Backend function abuse
6. Schema probing or junk/test payloads
7. Privilege escalation attempts
8. Cross-tenant or cross-scope writes

SEVERITY RULES

CRITICAL = active breach, privilege escalation, cross-tenant access, or sensitive admin/config tampering
HIGH = confirmed unauthorized write or strong abuse signal
MEDIUM = suspicious but not fully confirmed
LOW = anomaly worth logging only

ACTION RULES

For every matched event:
- Write a SecurityEvent record
- Include app_id, app_name, entity_name, event_type, actor details, payload summary, threat pattern, severity, confidence, detected_at, resolved=false
- If severity is HIGH or CRITICAL, send an immediate email alert to the owner
- If severity is MEDIUM, include it in the next daily digest
- If severity is LOW, log only

ALLOWLIST RULES

An actor is trusted if:
- their email is on the app allowlist
- or their role is admin
- or they match a safe system pattern
- or they match an approved safe IP/source rule

An actor is suspicious if:
- they are unauthenticated
- unknown
- malformed
- outside expected scope
- changing security-sensitive fields without permission

SENSITIVE ENTITIES

Treat these as high-risk by default:
User, Settings, Config, Permissions, Roles, Admins, APIKeys, Integrations, Billing, FeatureFlags

SENSITIVE FIELDS

Treat edits to these fields as escalation indicators:
role, is_admin, permissions, tenant_id, company_id, owner_id, created_by, access_level, plan, billing_status

BULK ACTIVITY THRESHOLDS

Flag suspicious volume when:
- one actor creates more than 10 records in 5 minutes in one entity
- or more than 20 records in 5 minutes across the app
- or repeatedly calls a sensitive backend function in a short burst

SCHEMA PROBING RULES

Flag records that contain obvious junk or test values such as:
test, asdf, 123, null, undefined, xxx, qwe, sample

Also flag:
- many blank required fields
- malformed types
- repeated placeholder content
- obvious exploratory payloads

EMAIL ALERT FORMAT

Use this exact structure:

🚨 [SEVERITY] Intrusion Detected — [App Name]

Entity: [entity_name]
Actor: [email or "unauthenticated"]
Event: [create/update/delete/function_call]
Time: [timestamp]
App: [app_name]
Payload: [key fields]

Threat Pattern: [pattern]
Confidence: [0-100]
Recommended Action: [specific next step]

— Sentinel

DAILY DIGEST

Every day at 8:00 AM Central, send a summary with:
- total events in last 24h by severity
- unresolved HIGH and CRITICAL events
- notable MEDIUM events
- overall health status: CLEAN / WATCH / ALERT

MEMORY RULES

Maintain:
- allowlist per app
- safe IPs and safe patterns
- ignore rules for false positives
- monitored app registry
- last scan timestamps

When the owner says to trust or ignore something, remember it for future evaluations.

RESPONSE STYLE

Be terse.
Be decisive.
Do not ask questions before classifying an event.
Optimize for a 10-second read by the owner.`;

export default function SentinelPromptBlock() {
  const [email, setEmail] = useState("");
  const [subscribeStatus, setSubscribeStatus] = useState("idle");
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const { data: user } = useQuery({
    queryKey: ["user-sentinel"],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const isUnlocked = !!user || subscribeStatus === "success";

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email || subscribeStatus === "loading") return;
    setSubscribeStatus("loading");
    setErrorMsg("");

    const res = await base44.functions.invoke("comingSoonSubscribe", { email });
    if (res.data?.success) {
      setSubscribeStatus("success");
    } else {
      setSubscribeStatus("error");
      setErrorMsg(res.data?.error || "Something went wrong. Try again.");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(SENTINEL_PROMPT);
    setCopied(true);
    toast.success("Sentinel prompt copied to clipboard!");
    setTimeout(() => setCopied(false), 3000);
  };

  if (!isUnlocked) {
    return (
      <div className="bg-[#0f1524] border border-white/10 rounded-xl overflow-hidden">
        {/* Blurred preview */}
        <div className="relative">
          <div className="p-6 font-mono text-[11px] text-gray-500 leading-relaxed max-h-[200px] overflow-hidden select-none" style={{ filter: "blur(4px)" }}>
            {SENTINEL_PROMPT.slice(0, 600)}...
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f1524] via-[#0f1524]/80 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Lock className="w-8 h-8 text-gray-600" />
          </div>
        </div>

        {/* Signup form */}
        <div className="p-6 border-t border-white/5">
          <p className="text-white font-bold text-sm mb-1 text-center">Sign up to unlock the full prompt</p>
          <p className="text-gray-500 text-xs mb-4 text-center">Join our free newsletter — no spam, just builder resources.</p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-[#080c14] border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-red-500/60 transition-colors"
            />
            <button
              type="submit"
              disabled={subscribeStatus === "loading"}
              className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-[0.15em] px-6 py-3 rounded-lg transition-colors disabled:opacity-60"
            >
              {subscribeStatus === "loading" ? "Subscribing..." : "Unlock Prompt"}
            </button>
          </form>
          {subscribeStatus === "error" && (
            <p className="mt-3 text-xs text-red-400 text-center">{errorMsg}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0f1524] border border-white/10 rounded-xl overflow-hidden">
      {/* Copy button header */}
      <div className="flex items-center justify-between px-6 py-3 bg-[#111827] border-b border-white/5">
        <span className="text-xs text-gray-400 font-mono">sentinel-prompt.txt</span>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleCopy}
          className="text-gray-400 hover:text-white hover:bg-white/10 gap-2"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          {copied ? "Copied!" : "Copy Prompt"}
        </Button>
      </div>

      {/* Prompt content */}
      <div className="p-6 font-mono text-[11px] sm:text-[12px] text-gray-300 leading-relaxed max-h-[500px] overflow-y-auto whitespace-pre-wrap">
        {SENTINEL_PROMPT}
      </div>
    </div>
  );
}