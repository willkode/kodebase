import React from "react";
import AgentFloatingLauncher from "@/components/agents/AgentFloatingLauncher";

export default function SupportTriageLauncher() {
  return (
    <AgentFloatingLauncher
      agentName="support_triage"
      title="Support & Triage"
      subtitle="Inbox triage assistant"
      greeting="Hi Will — I can triage inbound feedback and inquiries, pull customer context, and draft replies. What would you like to look at?"
      buttonLabel="Triage AI"
      requireAuth={true}
      adminOnly={true}
    />
  );
}