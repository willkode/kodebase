import React from "react";
import AgentFloatingLauncher from "@/components/agents/AgentFloatingLauncher";

export default function AffiliateConciergeLauncher() {
  return (
    <AgentFloatingLauncher
      agentName="affiliate_concierge"
      title="Affiliate Concierge"
      subtitle="Your growth coach"
      greeting="Welcome back! I can summarize your performance, recommend what to promote, and help you write better promo copy. Want a quick recap?"
      buttonLabel="Affiliate AI"
      requireAuth={true}
    />
  );
}