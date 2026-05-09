import React from "react";
import { Helmet } from "react-helmet-async";
import SEO from "@/components/SEO";
import V2Hero from "@/components/home2/v2/V2Hero";
import V2TrustBar from "@/components/home2/v2/V2TrustBar";
import V2FreeTools from "@/components/home2/v2/V2FreeTools";
import V2ExpertBridge from "@/components/home2/v2/V2ExpertBridge";
import V2PromptLibrary from "@/components/home2/v2/V2PromptLibrary";
import V2Videos from "@/components/home2/v2/V2Videos";
import V2Blog from "@/components/home2/v2/V2Blog";
import V2Problem from "@/components/home2/v2/V2Problem";
import V2WorkWithMe from "@/components/home2/v2/V2WorkWithMe";
import V2Process from "@/components/home2/v2/V2Process";
import V2Proof from "@/components/home2/v2/V2Proof";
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

      {/* 1. Hero — leads with "I share everything free" */}
      <V2Hero />

      {/* 2. Trust signals */}
      <V2TrustBar />

      {/* 3. Free Tools — proof of expertise */}
      <V2FreeTools />

      {/* 4. Quick service mention */}
      <V2ExpertBridge />

      {/* 5. Prompt Library — more free expertise */}
      <V2PromptLibrary />

      {/* 6. Latest Videos */}
      <V2Videos />

      {/* 7. Latest Blog */}
      <V2Blog />

      {/* 8. The problem (sets up the deep dive) */}
      <V2Problem />

      {/* 9. Work With Me — services + prompt packages combined */}
      <V2WorkWithMe />

      {/* 10. Process */}
      <V2Process />

      {/* 11. Proof / testimonials */}
      <V2Proof />

      {/* 12. Final CTA */}
      <V2FinalCTA />
    </div>
  );
}