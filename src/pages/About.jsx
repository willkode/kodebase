import React from 'react';
import SEO from '../components/SEO';

import ABHero from "@/components/about-redesign/ABHero";
import ABStatBar from "@/components/about-redesign/ABStatBar";
import ABStory from "@/components/about-redesign/ABStory";
import ABExpertise from "@/components/about-redesign/ABExpertise";
import ABExperience from "@/components/about-redesign/ABExperience";
import ABPrinciples from "@/components/about-redesign/ABPrinciples";
import ABFinalCTA from "@/components/about-redesign/ABFinalCTA";

export default function About() {
  return (
    <div className="bg-[#0a0e17] min-h-screen">
      <SEO
        title="About Will Kode — Base44 Expert & Full-Stack Developer"
        description="Will Kode is a certified Base44 Expert and full-stack developer with 28+ years of experience. Hire me to build, fix, or scale your app."
        pageName="About"
      />

      <ABHero />
      <ABStatBar />
      <ABStory />
      <ABExpertise />
      <ABExperience />
      <ABPrinciples />
      <ABFinalCTA />
    </div>
  );
}