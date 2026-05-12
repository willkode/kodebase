import React from "react";
import AgentFloatingLauncher from "@/components/agents/AgentFloatingLauncher";

export default function CodeReviewAssistantLauncher() {
  return (
    <AgentFloatingLauncher
      agentName="code_review_assistant"
      title="Code Review Assistant"
      subtitle="Triage & convert issues to tasks"
      greeting="Hey — I can summarize your latest code review, recommend what to fix first, and convert issues into ready-to-build tasks with dev prompts. Where do you want to start?"
      buttonLabel="Review AI"
      requireAuth={true}
    />
  );
}