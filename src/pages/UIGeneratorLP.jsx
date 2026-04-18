import React from "react";
import { Palette, Zap, Code, Layout, Copy, Sparkles, Check, Layers } from "lucide-react";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

const launchUrl = "https://pro.kodebase.us/UIGenerator";
const goLaunch = () => window.open(launchUrl, "_blank", "noopener,noreferrer");

const items = [
  { icon: Zap, title: "Lightning Fast", desc: "Generate production-ready UI components in seconds." },
  { icon: Code, title: "Clean Code", desc: "Well-structured, maintainable code that follows best practices." },
  { icon: Layout, title: "Responsive Design", desc: "Mobile-first and fully responsive by default." },
  { icon: Copy, title: "Easy Integration", desc: "Copy and paste directly into your project — zero config." },
  { icon: Palette, title: "Themable", desc: "Customizable color schemes and design tokens." },
  { icon: Check, title: "Accessible", desc: "WCAG-friendly components built with shadcn/ui." },
  { icon: Sparkles, title: "Dark Mode", desc: "Every component supports dark mode out of the box." },
  { icon: Layers, title: "Save to Vault", desc: "Store and reuse components across projects." },
];

export default function UIGeneratorLP() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="UIGeneratorLP" title="UI Generator — Generate Beautiful UI Components" />

      <ServiceHero
        badge="UI Component Generator"
        badgeIcon={Palette}
        headline="Generate beautiful UI"
        highlightedText="in seconds"
        subheadline="Stop building UI components from scratch. Generate production-ready, accessible components with AI-powered prompts. Copy, paste, and ship faster."
        priceCallout="Pro Tool — Part of MVP Studio"
        buttons={[
          { label: "Generate a Component", onClick: goLaunch },
          { label: "How It Works", onClick: () => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" }) },
        ]}
      />

      <ServiceIncludes title="What You Get" items={items} />

      <ServiceBestFit items={[
        "Developers who hate building UI from scratch",
        "Teams standardizing their component library",
        "Base44 builders speeding up iteration",
        "Founders who want polished UI without a designer",
        "Anyone shipping Tailwind + shadcn/ui apps",
      ]} />

      <div id="process">
        <ServiceProcess steps={[
          { title: "Describe your component", desc: "Plain language: 'A pricing card with 3 tiers and a popular badge.'" },
          { title: "Pick your style", desc: "Theme, colors, density, and mood." },
          { title: "Preview the output", desc: "See your component rendered live before exporting." },
          { title: "Copy the code", desc: "React, Vue, or HTML — ready to drop into your project." },
          { title: "Save to Vault", desc: "Reuse across all your future projects." },
        ]} />
      </div>

      <ServiceFAQ items={[
        { q: "What framework is the output?", a: "React + Tailwind + shadcn/ui by default. Vue and HTML exports are also supported." },
        { q: "Is it accessible?", a: "Yes. All generated components follow WCAG best practices." },
        { q: "Can I customize styling?", a: "Yes. Pick your theme, colors, density, and style before generation." },
        { q: "Where do my saved components live?", a: "In the Vault — accessible from any project in MVP Studio." },
      ]} />

      <ServiceCTA
        headline="Ready to build beautiful UIs?"
        subheadline="Stop coding components from scratch. Generate them instantly."
        buttons={[
          { label: "Start Generating", onClick: goLaunch },
          { label: "Browse All Tools", onClick: () => window.location.href = "/Tools" },
        ]}
      />
    </div>
  );
}