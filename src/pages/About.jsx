import React from 'react';
import SEO from '../components/SEO';

import ABHero from "@/components/about-redesign/ABHero";
import ABStatBar from "@/components/about-redesign/ABStatBar";
import ABBio from "@/components/about-redesign/ABBio";
import ABStory from "@/components/about-redesign/ABStory";
import ABExpertise from "@/components/about-redesign/ABExpertise";
import ABExperience from "@/components/about-redesign/ABExperience";
import ABPrinciples from "@/components/about-redesign/ABPrinciples";
import ABFinalCTA from "@/components/about-redesign/ABFinalCTA";

export default function About() {
  return (
    <div className="bg-[#0a0e17] min-h-screen">
      <SEO
        title="Base44 Expert — Will Kode | OG Partner & Trusted Moderator"
        description="Will Kode is the Base44 Expert: OG Partner (top 3 signups), Founding Ambassador, Discord & Reddit Moderator. Featured by Base44. Direct access to the dev team."
        pageName="About"
      />

      <ABHero />
      <ABStatBar />
      <ABBio />
      <ABStory />
      <ABExpertise />
      <ABExperience />
      <ABPrinciples />
      <ABFinalCTA />
    </div>
  );
}