import React from "react";
import AgentFloatingLauncher from "@/components/agents/AgentFloatingLauncher";

export default function CRMActionQueueLauncher() {
  return (
    <AgentFloatingLauncher
      agentName="crm_action_queue"
      title="CRM Action Queue"
      subtitle="Next-best-action assistant"
      greeting="Hey Will — I can surface your most important customer-facing moves today. Want me to scan leads, orders, and retainers?"
      buttonLabel="Action Queue AI"
      requireAuth={true}
      adminOnly={true}
    />
  );
}