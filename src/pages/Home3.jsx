import React from "react";
import { Helmet } from "react-helmet-async";
import SEO from "@/components/SEO";
import H3Hero from "@/components/home3/H3Hero";
import H3StatsHUD from "@/components/home3/H3StatsHUD";
import H3Problem from "@/components/home3/H3Problem";
import H3Arsenal from "@/components/home3/H3Arsenal";
import H3LatestDrops from "@/components/home3/H3LatestDrops";
import H3Services from "@/components/home3/H3Services";
import H3Process from "@/components/home3/H3Process";
import H3Proof from "@/components/home3/H3Proof";
import H3FinalCTA from "@/components/home3/H3FinalCTA";

export default function Home3() {
  return (
    <div className="bg-[#05060d] min-h-screen">
      <SEO pageName="Home3" />

      {/* Scoped fonts: Inter Tight body + JetBrains Mono HUD readouts */}
      <Helmet>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </Helmet>
      <style>{`
        .font-h3 { font-family: 'Inter Tight', system-ui, -apple-system, sans-serif; }
        .font-mono, .home3-page .font-mono { font-family: 'JetBrains Mono', ui-monospace, monospace; }
      `}</style>

      <div className="home3-page">
        <H3Hero />
        <H3StatsHUD />
        <H3Problem />
        <H3Arsenal />
        <H3LatestDrops />
        <H3Services />
        <H3Process />
        <H3Proof />
        <H3FinalCTA />
      </div>
    </div>
  );
}