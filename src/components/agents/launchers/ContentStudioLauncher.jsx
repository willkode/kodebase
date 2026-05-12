import React from "react";
import AgentFloatingLauncher from "@/components/agents/AgentFloatingLauncher";

export default function ContentStudioLauncher() {
  return (
    <AgentFloatingLauncher
      agentName="content_studio"
      title="Content Studio"
      subtitle="Blog, social & newsletter drafts"
      greeting="Hey Will — I draft blog posts, social copy, and newsletters. I always save as drafts so you can review and publish. What do you want to create?"
      buttonLabel="Content AI"
      requireAuth={true}
      adminOnly={true}
    />
  );
}