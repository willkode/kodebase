import React from "react";
import { Helmet } from "react-helmet-async";
import SEO from "@/components/SEO";
import ToolsHero from "@/components/tools-redesign/ToolsHero";
import ToolsFeatured from "@/components/tools-redesign/ToolsFeatured";
import ToolsGrid from "@/components/tools-redesign/ToolsGrid";
import ToolsPicker from "@/components/tools-redesign/ToolsPicker";
import ToolsWorkflow from "@/components/tools-redesign/ToolsWorkflow";
import ToolsFAQ from "@/components/tools-redesign/ToolsFAQ";
import ToolsFinalCTA from "@/components/tools-redesign/ToolsFinalCTA";

export default function Tools2() {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="Tools" />

      <Helmet>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </Helmet>
      <style>{`.font-tools { font-family: 'Inter Tight', system-ui, -apple-system, sans-serif; }`}</style>

      <ToolsHero />
      <ToolsFeatured />
      <ToolsGrid />
      <ToolsPicker />
      <ToolsWorkflow />
      <ToolsFAQ />
      <ToolsFinalCTA />
    </div>
  );
}