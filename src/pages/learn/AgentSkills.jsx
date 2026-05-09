import React from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from '@/components/SEO';
import ServiceCTA from '@/components/services/ServiceCTA';
import { AGENT_SKILLS } from '@/lib/agentSkillsData';

import ASHero from '@/components/agent-skills-redesign/ASHero';
import ASHowItWorks from '@/components/agent-skills-redesign/ASHowItWorks';
import ASInstallSteps from '@/components/agent-skills-redesign/ASInstallSteps';
import ASSkillsGrid from '@/components/agent-skills-redesign/ASSkillsGrid';

export default function AgentSkills() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#0a0e17] min-h-screen text-white">
      <SEO
        pageName="AgentSkills"
        title="Agent Skills — Specialized AI Playbooks for Builders | KodeBase"
        description="Agent Skills are focused, expert-level playbooks the AI uses on demand — for code reviews, security audits, design, accessibility, and more. Learn how Will Kode uses them to ship better apps."
      />

      <ASHero skillsCount={AGENT_SKILLS.length} />

      <ASHowItWorks />

      <ASInstallSteps />

      <ASSkillsGrid skills={AGENT_SKILLS} />

      <ServiceCTA
        headline="Want help building with skills?"
        subheadline="Book a 1-on-1 session to set up custom agent skills for your own Base44 app — or grab the prompt library to apply them yourself."
        buttons={[
          { label: "Book a Kode Session", onClick: () => navigate("/services/kode-sessions") },
          { label: "Browse Prompt Library", onClick: () => navigate("/PromptLibrary") },
        ]}
      />
    </div>
  );
}