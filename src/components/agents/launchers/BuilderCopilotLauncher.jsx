import React from "react";
import AgentFloatingLauncher from "@/components/agents/AgentFloatingLauncher";

export default function BuilderCopilotLauncher() {
  return (
    <AgentFloatingLauncher
      agentName="builder_copilot"
      title="Builder Copilot"
      subtitle="Your AI build partner"
      greeting="Hey — I'm your Builder Copilot. I can help you plan an MVP, generate map items and tasks, and recommend resources. What are you working on?"
      buttonLabel="Builder Copilot"
      requireAuth={true}
    />
  );
}