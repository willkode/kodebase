import React from "react";
import AgentFloatingLauncher from "@/components/agents/AgentFloatingLauncher";

export default function SentinelAnalystLauncher() {
  return (
    <AgentFloatingLauncher
      agentName="sentinel_analyst"
      title="Sentinel Analyst"
      subtitle="Security event triage"
      greeting="Hey Will — I can review recent security events, correlate actor patterns, and draft ignore rules for your approval. Want a current threat summary?"
      buttonLabel="Sentinel AI"
      requireAuth={true}
      adminOnly={true}
    />
  );
}