import React from "react";
import { useNavigate } from "react-router-dom";
import { Bug, Shield, Code, Wrench, FileText, Search, AlertTriangle, Layers, CheckCircle2 } from "lucide-react";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServicePricingCards from "@/components/services/ServicePricingCards";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import BuyNowModal from "@/components/services/BuyNowModal";
import { trackEvent } from "@/components/GoogleAnalytics";

const includes = [
  { icon: Search, title: "App Review", desc: "Complete walkthrough of your entire app" },
  { icon: Bug, title: "Issue Discovery", desc: "Every bug and problem identified" },
  { icon: FileText, title: "Written Report", desc: "Detailed findings grouped by priority" },
  { icon: Wrench, title: "Fix Prompts", desc: "Copy-paste prompts to fix every issue" },
  { icon: Layers, title: "Grouped Findings", desc: "Issues organized by category and severity" },
  { icon: CheckCircle2, title: "Next Steps", desc: "Recommended action plan" },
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

export default function ERServicePage() {
  const navigate = useNavigate();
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

  const scrollToPricing = () => document.querySelector('.pricing-section')?.scrollIntoView({ behavior: "smooth" });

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

      <ServiceHero
        badge="Professional App Audit"
        badgeIcon={Bug}
        headline="ER Service: Fast App Audit +"
        highlightedText="Fix Prompts"
        subheadline="I scan your app, identify issues, and deliver a report with prompts to fix them."
        priceCallout="Audit Only — $50  |  Audit + Fix — $125"
        buttons={[
          { label: "Start Audit", onClick: scrollToPricing },
          { label: "Order Audit + Fix", onClick: scrollToPricing },
        ]}
      />

      <ServiceIncludes title="What's Included" items={includes} columns={3} />

      {/* What I Check */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-10">What I Check</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {checkItems.map((item, i) => (
              <div key={i} className="bg-[#161b22] border border-gray-800 rounded-xl p-5">
                <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
                <p className="text-gray-400 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="pricing-section">
        <ServicePricingCards cards={[
        {
          icon: FileText, title: "Audit Only", subtitle: "Report + prompts", price: "$50", priceNote: "one-time",
          features: ["Complete app review", "All issues identified", "Detailed report", "Copy-paste fix prompts", "Recommended next steps"],
          ctaLabel: "Buy Now", onCTA: () => handleBuyNow("audit"),
        },
        {
          icon: Wrench, title: "Audit + Fix", subtitle: "Report + direct fix implementation", price: "$125", priceNote: "one-time",
          features: ["Everything in Audit Only", "Will fixes all issues found", "Same-day turnaround", "Verified working after fix"],
          ctaLabel: "Buy Now", onCTA: () => handleBuyNow("audit-fix"), featured: true, badge: "Most Popular",
        },
      ]} />
      </div>

      <ServiceProcess steps={[
        { title: "Choose your package", desc: "Audit Only or Audit + Fix." },
        { title: "Add to cart", desc: "Select your package and proceed to checkout." },
        { title: "Complete intake form", desc: "Share your app details and known issues." },
        { title: "Schedule intake call", desc: "Pick a time for the initial review call." },
        { title: "Audit begins", desc: "Will reviews your app and identifies all issues." },
        { title: "Get your report", desc: "Detailed findings with fix prompts delivered." },
      ]} />

      <ServiceFAQ items={[
        { q: "What kinds of apps do you audit?", a: "Primarily Base44 apps, but I can review apps on other platforms too. Just share the details." },
        { q: "Do you need login access?", a: "It helps for a deeper review, but it's not required. I can work with screenshots and screen recordings too." },
        { q: "What if I only want the report?", a: "That's what Audit Only is for. You get the full report with fix prompts you can use yourself." },
        { q: "What if I want the fixes later?", a: "You can start with Audit Only and upgrade to include fixes at any time." },
        { q: "How do I receive the report?", a: "You'll receive a detailed PDF or document by email within 24–48 hours." },
      ]} />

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