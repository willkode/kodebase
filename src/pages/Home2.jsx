import React from "react";
import SEO from "@/components/SEO";
import HeroSection from "@/components/home/HeroSection";
import SocialBar from "@/components/home/SocialBar";
import NextEvents from "@/components/home/NextEvents";
import UpcomingStreamsRedesigned from "@/components/home2/redesign/UpcomingStreamsRedesigned";
import LatestVideosRedesigned from "@/components/home2/redesign/LatestVideosRedesigned";
import LatestPromptsRedesigned from "@/components/home2/redesign/LatestPromptsRedesigned";
import AboutWillKodeRedesigned from "@/components/home2/redesign/AboutWillKodeRedesigned";
import ServicesShowcaseRedesigned from "@/components/home2/redesign/ServicesShowcaseRedesigned";
import ToolsShowcaseRedesigned from "@/components/home2/redesign/ToolsShowcaseRedesigned";
import WhyKodeBaseRedesigned from "@/components/home2/redesign/WhyKodeBaseRedesigned";
import RecentContentRedesigned from "@/components/home2/redesign/RecentContentRedesigned";
import Home2CTARedesigned from "@/components/home2/redesign/Home2CTARedesigned";

export default function Home2() {
  return (
    <div className="bg-[#0a0e17]">
      <SEO pageName="Home2" />
      <HeroSection />
      <SocialBar />
      <NextEvents />
      <UpcomingStreamsRedesigned />
      <AboutWillKodeRedesigned />
      <WhyKodeBaseRedesigned />
      <LatestVideosRedesigned />
      <LatestPromptsRedesigned />
      <ServicesShowcaseRedesigned />
      <ToolsShowcaseRedesigned />
      <RecentContentRedesigned />
      <Home2CTARedesigned />
    </div>
  );
}