import React from "react";
import SEO from "@/components/SEO";
import HeroSection from "@/components/home/HeroSection";
import SentinelSpotlight from "@/components/home2/SentinelSpotlight";
import ToolsShowcase from "@/components/home2/ToolsShowcase";
import WhyKodeBase from "@/components/home2/WhyKodeBase";
import Home2CTA from "@/components/home2/Home2CTA";

export default function Home2() {
  return (
    <div className="bg-[#0a0e17]">
      <SEO pageName="Home2" />
      <HeroSection />
      <SentinelSpotlight />
      <ToolsShowcase />
      <WhyKodeBase />
      <Home2CTA />
    </div>
  );
}