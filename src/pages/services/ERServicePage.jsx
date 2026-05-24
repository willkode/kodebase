import React from "react";
import { Bug, Wrench, FileText, Search, Layers, CheckCircle2 } from "lucide-react";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import BuyNowModal from "@/components/services/BuyNowModal";
import { trackEvent } from "@/components/GoogleAnalytics";

import ERHero from "@/components/er-service-redesign/ERHero";
import ERIncludes from "@/components/er-service-redesign/ERIncludes";
import ERChecklist from "@/components/er-service-redesign/ERChecklist";
import ERPricing from "@/components/er-service-redesign/ERPricing";
import ERProcess from "@/components/er-service-redesign/ERProcess";
import RelatedServices from "@/components/services/RelatedServices";

const includes = [
  { icon: Search, title: "App Review", desc: "Complete walkthrough of your entire app", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/0fc09f55b_generated_image.png" },
  { icon: Bug, title: "Issue Discovery", desc: "Every bug and problem identified", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/e7649e493_generated_image.png" },
  { icon: FileText, title: "Written Report", desc: "Detailed findings grouped by priority", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/f4a083726_generated_image.png" },
  { icon: Wrench, title: "Fix Prompts", desc: "Copy-paste prompts to fix every issue", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/004c4d76c_generated_image.png" },
  { icon: Layers, title: "Grouped Findings", desc: "Issues organized by category and severity", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/d7b8a23fa_generated_image.png" },
  { icon: CheckCircle2, title: "Next Steps", desc: "Recommended action plan", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/ae800c705_generated_image.png" },
];

const checkItems = [
  { title: "Broken Flows", desc: "Buttons, forms, and navigation that don't work" },
  { title: "UI & Layout Issues", desc: "Visual bugs, responsiveness, and design problems" },
  { title: "Prompt Problems", desc: "AI prompts producing bad or inconsistent results" },
  { title: "Poor App Structure", desc: "Messy code, missing components, bad architecture" },
  { title: "Logic Errors", desc: "Conditions and workflows that produce wrong results" },
  { title: "Workflow Gaps", desc: "Missing steps or incomplete user flows" },
  { title: "Permissions Issues", desc: "RLS rules and access control problems" },
  { title: "Performance Concerns", desc: "Slow loading, redundant queries, heavy pages" },
  { title: "Code Quality Scan", desc: "Anti-patterns, unused code, and maintainability issues" },
  { title: "Codebase Cleanup", desc: "Bloat, dead code, redundant logic, and lean optimization" },
  { title: "RLS Audit", desc: "Row Level Security rules, access control, and permissions" },
  { title: "Error Logging & Debugging", desc: "Silent failures, runtime errors, and error tracing" },
  { title: "Mobile Optimization", desc: "Responsiveness, touch targets, and layout breakpoints" },
  { title: "Desktop UI Review", desc: "Layout, spacing, visual hierarchy, and design consistency" },
];

const faqItems = [
  { q: "What kinds of apps do you audit?", a: "Primarily Base44 apps, but I can review apps on other platforms too. Just share the details." },
  { q: "Do you need login access?", a: "It helps for a deeper review, but it's not required. I can work with screenshots and screen recordings too." },
  { q: "What if I only want the report?", a: "That's what Audit Only is for. You get the full report with fix prompts you can use yourself." },
  { q: "What if I want the fixes later?", a: "You can start with Audit Only and upgrade to include fixes at any time." },
  { q: "How do I receive the report?", a: "You'll receive a detailed PDF or document by email within 24–48 hours." },
];

export default function ERServicePage() {
  const [buyNow, setBuyNow] = React.useState(null);

  React.useEffect(() => {
    try {
      trackEvent('view_item', {
        currency: 'USD',
        items: [{
          item_name: 'ER Service',
          item_category: 'service',
          item_id: 'er-service',
        }],
      });
    } catch (_e) { /* non-blocking */ }
  }, []);

  const scrollToPricing = () =>
    document.getElementById('pricing')?.scrollIntoView({ behavior: "smooth" });

  const handleBuyNow = (packageType) => {
    const prices = { "audit": 50, "audit-fix": 125 };
    const titles = { "audit": "ER Service Audit", "audit-fix": "ER Service Audit + Fix" };
    setBuyNow({
      service: "er-service",
      packageType,
      title: titles[packageType],
      price: prices[packageType],
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="ERService" title="ER Service — Fast App Audit + Fix Prompts" />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "ER Service — App Audit + Fix",
        "description": "Fast Base44 app audit with a written report and copy-paste fix prompts. Optional add-on for direct fix implementation.",
        "provider": { "@id": "https://kodebase.us/#organization" },
        "serviceType": "App Audit & Bug Fix",
        "areaServed": "Worldwide",
        "url": "https://kodebase.us/services/er-service",
        "offers": [
          { "@type": "Offer", "name": "ER Service Audit", "price": "50", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://kodebase.us/services/er-service" },
          { "@type": "Offer", "name": "ER Service Audit + Fix", "price": "125", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://kodebase.us/services/er-service" }
        ]
      }} />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://kodebase.us/services" },
          { "@type": "ListItem", "position": 3, "name": "ER Service", "item": "https://kodebase.us/services/er-service" }
        ]
      }} />

      <ERHero
        onPrimary={scrollToPricing}
        onSecondary={scrollToPricing}
      />

      <ERIncludes items={includes} />

      <ERChecklist items={checkItems} />

      <ERPricing onBuy={handleBuyNow} />

      <ERProcess />

      <ServiceFAQ items={faqItems} />

      <RelatedServices
        heading="After the audit — what's next?"
        subheading="Most apps need more than a one-time fix. Here's what comes after."
        items={[
          { label: "Security focus", title: "Security Audit + Fix", desc: "Lock down auth, RLS rules, and data exposure after the general audit.", href: "/services/security-audit" },
          { label: "Custom work", title: "Hire Me", desc: "Need bigger fixes or a rebuild? Get a full custom-project quote.", href: "/services/hire-me" },
          { label: "Ongoing care", title: "KodeCare", desc: "Avoid future emergencies with a monthly support retainer.", href: "/services/kodecare" },
        ]}
      />

      <ServiceCTA
        headline="Need a second set of expert eyes on your app?"
        buttons={[
          { label: "Start Audit", onClick: scrollToPricing },
          { label: "Buy Audit + Fix", onClick: scrollToPricing },
        ]}
      />

      <BuyNowModal
        open={!!buyNow}
        onClose={() => setBuyNow(null)}
        service={buyNow?.service}
        packageType={buyNow?.packageType}
        title={buyNow?.title}
        price={buyNow?.price}
        notesLabel="App URL and known issues (optional)"
      />
    </div>
  );
}