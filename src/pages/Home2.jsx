import React from "react";
import SEO from "@/components/SEO";
import HeroSection from "@/components/home/HeroSection";
import SocialBar from "@/components/home/SocialBar";
import ServicesShowcase from "@/components/home2/ServicesShowcase";
import ToolsShowcase from "@/components/home2/ToolsShowcase";
import WhyKodeBase from "@/components/home2/WhyKodeBase";
import Home2CTA from "@/components/home2/Home2CTA";
import NextEvents from "@/components/home/NextEvents";
import UpcomingStreams from "@/components/home2/UpcomingStreams";
import LatestVideos from "@/components/home2/LatestVideos";
import RecentContent from "@/components/home2/RecentContent";
import AboutWillKode from "@/components/home2/AboutWillKode";

export default function Home2() {
  return (
    <div className="bg-[#0a0e17]">
      <SEO pageName="Home2" />
      <HeroSection />
      <SocialBar />
      <NextEvents />
      <UpcomingStreams />
      <LatestVideos />
      <AboutWillKode />
      <ServicesShowcase />
      <ToolsShowcase />
      <WhyKodeBase />
      <RecentContent />
      <Home2CTA />
    </div>
  );
}