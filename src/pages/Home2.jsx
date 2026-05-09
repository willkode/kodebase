import React from "react";
import SEO from "@/components/SEO";
import Home2InterTightStyle from "@/components/home2/v2/Home2InterTightStyle";
import Hero from "@/components/home2/v2/Hero";
import ProofBar from "@/components/home2/v2/ProofBar";
import ProblemSection from "@/components/home2/v2/ProblemSection";
import SolutionSection from "@/components/home2/v2/SolutionSection";
import ProcessSection from "@/components/home2/v2/ProcessSection";
import TestimonialsSection from "@/components/home2/v2/TestimonialsSection";
import FinalCTA from "@/components/home2/v2/FinalCTA";

export default function Home2() {
  return (
    <>
      <Home2InterTightStyle />
      <div className="home2-v2 bg-[#0a0e17]">
        <SEO pageName="Home2" />
        <Hero />
        <ProofBar />
        <ProblemSection />
        <SolutionSection />
        <ProcessSection />
        <TestimonialsSection />
        <FinalCTA />
      </div>
    </>
  );
}