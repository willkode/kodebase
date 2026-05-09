import React from "react";
import { Helmet } from "react-helmet-async";
import SEO from "@/components/SEO";
import V2Hero from "@/components/home2/v2/V2Hero";
import V2TrustBar from "@/components/home2/v2/V2TrustBar";
import V2Problem from "@/components/home2/v2/V2Problem";
import V2TwoPaths from "@/components/home2/v2/V2TwoPaths";
import V2FreeTools from "@/components/home2/v2/V2FreeTools";
import V2Services from "@/components/home2/v2/V2Services";
import V2Process from "@/components/home2/v2/V2Process";
import V2Proof from "@/components/home2/v2/V2Proof";
import V2Videos from "@/components/home2/v2/V2Videos";
import V2Blog from "@/components/home2/v2/V2Blog";
import V2FinalCTA from "@/components/home2/v2/V2FinalCTA";

export default function Home2() {
  return (
    <div className="bg-[#0a0e17]">
      <SEO pageName="Home2" />

      {/* Inter Tight scoped to Home2 only via .font-h2v2 utility class */}
      <Helmet>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </Helmet>
      <style>{`.font-h2v2 { font-family: 'Inter Tight', system-ui, -apple-system, sans-serif; }`}</style>

      <V2Hero />
      <V2TrustBar />
      <V2Problem />
      <V2TwoPaths />
      <V2FreeTools />
      <V2Services />
      <V2Process />
      <V2Proof />
      <V2Videos />
      <V2Blog />
      <V2FinalCTA />
    </div>
  );
}