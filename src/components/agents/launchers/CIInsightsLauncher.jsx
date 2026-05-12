import React from "react";
import AgentFloatingLauncher from "@/components/agents/AgentFloatingLauncher";

export default function CIInsightsLauncher() {
  return (
    <AgentFloatingLauncher
      agentName="ci_insights"
      title="CI Insights"
      subtitle="Conversion analyst"
      greeting="Hey Will — I can summarize what's helping or hurting your conversion this period, with a Win, Problem, and Opportunity. Want today's recap?"
      buttonLabel="Insights AI"
      requireAuth={true}
      adminOnly={true}
    />
  );
}