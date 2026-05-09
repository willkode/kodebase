import React from "react";
import SEO from "@/components/SEO";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import { promptPackages } from "@/lib/promptPackages";
import { trackEvent } from "@/components/GoogleAnalytics";

import PPHero from "@/components/prompt-packages-redesign/PPHero";
import PPValueProps from "@/components/prompt-packages-redesign/PPValueProps";
import PPPackagesGrid from "@/components/prompt-packages-redesign/PPPackagesGrid";
import PPProcess from "@/components/prompt-packages-redesign/PPProcess";
import PPFreeLibraryCTA from "@/components/prompt-packages-redesign/PPFreeLibraryCTA";

const scrollToPackages = () =>
  document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" });

const scrollToHowItWorks = () =>
  document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });

const faqItems = [
  { q: "What is a prompt package?", a: "A curated bundle of professionally engineered prompts that work together to help you build a complete system — planning, scaffolding, building, reviewing, and shipping." },
  { q: "Which AI tools do these work with?", a: "All of them. ChatGPT, Claude, Gemini, Cursor, and any AI coding assistant. The prompts are platform-agnostic." },
  { q: "Do I get future prompt updates?", a: "Yes. Every package includes lifetime updates — when prompts improve, you get the new versions automatically." },
  { q: "Can I upgrade later?", a: "Yes. Buy any package today and upgrade later by paying the difference." },
  { q: "Is this a subscription?", a: "No. Every package is a one-time purchase with lifetime access and updates." },
  { q: "Do you offer custom packages?", a: "Yes — Enterprise Stack includes custom prompt request credits, or you can hire me directly via the Hire Me service." },
];

export default function PromptPackagesPage() {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // GA4: view_item_list for prompt packages
  React.useEffect(() => {
    try {
      trackEvent('view_item_list', {
        item_list_name: 'Prompt Packages',
        items: promptPackages.map((p, i) => ({
          item_name: p.name,
          item_category: 'prompt_package',
          index: i,
          price: typeof p.salePrice === 'number' ? p.salePrice : (typeof p.price === 'number' ? p.price : undefined),
        })),
      });
    } catch (_e) { /* non-blocking */ }
  }, []);

  const handleSelectPackage = (p) => {
    try {
      trackEvent('select_item', {
        item_list_name: 'Prompt Packages',
        items: [{
          item_name: p.name,
          item_category: 'prompt_package',
          price: typeof p.salePrice === 'number' ? p.salePrice : (typeof p.price === 'number' ? p.price : undefined),
        }],
      });
    } catch (_e) { /* non-blocking */ }
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO
        pageName="PromptPackages"
        title="Premium Prompts — Kode Marketing Engine by KodeBase"
        description="The Kode Marketing Engine — professionally engineered prompt packages for social, email, SMS, and auto-blogging systems. Buy standalone or get the all-in-one bundle."
      />

      <PPHero
        onPrimary={scrollToPackages}
        onSecondary={scrollToHowItWorks}
      />

      <PPValueProps />

      <PPPackagesGrid packages={promptPackages} onSelect={handleSelectPackage} />

      <PPProcess />

      <ServiceFAQ items={faqItems} />

      <ServiceCTA
        headline="Ready to ship higher-grade systems?"
        subheadline="Pick a package and get started — lifetime access, lifetime updates."
        buttons={[
          { label: "Browse packages", onClick: scrollToPackages },
        ]}
      />

      <PPFreeLibraryCTA />
    </div>
  );
}