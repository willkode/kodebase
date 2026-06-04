import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Rss } from 'lucide-react';
import SEO from '@/components/SEO';
import ServiceCTA from '@/components/services/ServiceCTA';
import { AGENT_SKILLS } from '@/lib/agentSkillsData';

import ASHero from '@/components/agent-skills-redesign/ASHero';
import ASHowItWorks from '@/components/agent-skills-redesign/ASHowItWorks';
import ASInstallSteps from '@/components/agent-skills-redesign/ASInstallSteps';
import ASSkillsGrid from '@/components/agent-skills-redesign/ASSkillsGrid';

const RSS_URL = 'https://kodebase.us/functions/rss';

export default function AgentSkills() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#0a0e17] min-h-screen text-white">
      <SEO
        pageName="AgentSkills"
        title="Agent Skills — Specialized AI Playbooks for Builders | KodeBase"
        description="Agent Skills are focused, expert-level playbooks the AI uses on demand — for code reviews, security audits, design, accessibility, and more. Learn how Will Kode uses them to ship better apps."
      />
      <Helmet>
        <link rel="alternate" type="application/rss+xml" title="KodeBase Agent Skills RSS" href={RSS_URL} />
      </Helmet>

      <ASHero skillsCount={AGENT_SKILLS.length} />

      <ASHowItWorks />

      <ASInstallSteps />

      <ASSkillsGrid skills={AGENT_SKILLS} />

      <div className="max-w-[1200px] mx-auto px-6 pb-12 text-center">
        <a
          href={RSS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-orange-400 hover:text-orange-300 transition-colors"
        >
          <Rss className="w-4 h-4" />
          Subscribe via RSS
        </a>
      </div>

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