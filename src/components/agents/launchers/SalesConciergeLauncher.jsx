import React from "react";
import AgentFloatingLauncher from "@/components/agents/AgentFloatingLauncher";

export default function SalesConciergeLauncher() {
  return (
    <AgentFloatingLauncher
      agentName="sales_concierge"
      title="Sales Concierge"
      subtitle="Find the right service for you"
      greeting="Hi! I can help you figure out which KodeBase service fits best — sessions, audits, retainers, or custom work. What are you trying to do?"
      buttonLabel="Ask Will's AI"
      requireAuth={true}
    />
  );
}