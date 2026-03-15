import React from "react";
import SEO from "@/components/SEO";
import HeroSection from "@/components/home/HeroSection";
import ServicesShowcase from "@/components/home2/ServicesShowcase";
import ToolsShowcase from "@/components/home2/ToolsShowcase";
import WhyKodeBase from "@/components/home2/WhyKodeBase";
import Home2CTA from "@/components/home2/Home2CTA";
import NextEvents from "@/components/home/NextEvents";
import RecentContent from "@/components/home2/RecentContent";
import SentinelSpotlight from "@/components/home2/SentinelSpotlight";

export default function Home2() {
  return (
    <div className="bg-[#0a0e17]">
      <SEO pageName="Home2" />
      <HeroSection />
      <NextEvents />
      <SentinelSpotlight />
      <ServicesShowcase />
      <ToolsShowcase />
      <WhyKodeBase />
      <RecentContent />
      <Home2CTA />
    </div>
  );
}