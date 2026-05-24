import React from "react";
import { Rocket, Code, Users, Zap, Wrench, Shield, Sparkles, Monitor } from "lucide-react";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import ServiceForm from "@/components/services/ServiceForm";
import { trackEvent } from "@/components/GoogleAnalytics";

import HMHero from "@/components/hire-me-redesign/HMHero";
import HMHelpWith from "@/components/hire-me-redesign/HMHelpWith";
import HMStats from "@/components/hire-me-redesign/HMStats";
import HMBestFit from "@/components/hire-me-redesign/HMBestFit";
import HMProcess from "@/components/hire-me-redesign/HMProcess";
import RelatedServices from "@/components/services/RelatedServices";

const scrollToForm = () => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" });
const scrollToHelpWith = () => document.getElementById("help-with")?.scrollIntoView({ behavior: "smooth" });

const helpWith = [
  { icon: Code, title: "Custom App Builds", desc: "Full-stack apps from scratch", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/d5f7ed17f_generated_image.png" },
  { icon: Wrench, title: "Architecture Cleanup", desc: "Restructure messy codebases", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/50b61dc7e_generated_image.png" },
  { icon: Zap, title: "Feature Development", desc: "Build specific features fast", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/aed8a93a8_generated_image.png" },
  { icon: Monitor, title: "Debugging & Rescue", desc: "Fix broken or stuck projects", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/f7aa32e96_generated_image.png" },
  { icon: Sparkles, title: "Advanced Prompts", desc: "Complex AI prompt systems", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/3500c976d_generated_image.png" },
  { icon: Shield, title: "Security Hardening", desc: "Lock down your app properly", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/7737a11a7_generated_image.png" },
  { icon: Rocket, title: "Product Strategy", desc: "Plan your build before you code", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/a3706c280_generated_image.png" },
  { icon: Users, title: "UI & Workflow", desc: "Refine user experience and flows", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/ec53fdc24_generated_image.png" },
];

const formFields = [
  { name: "full_name", label: "Full Name", placeholder: "Your full name", required: true },
  { name: "email", label: "Email Address", type: "email", placeholder: "you@example.com", required: true },
  { name: "phone", label: "Phone Number", type: "tel", placeholder: "(555) 555-5555" },
  { name: "company_name", label: "Company Name", placeholder: "Company (optional)" },
  { name: "project_name", label: "Project Name", placeholder: "What's the project called?", required: true },
  { name: "project_type", label: "Project Type", type: "select", placeholder: "Select project type", options: [
    { value: "new-build", label: "New Build" },
    { value: "feature-add", label: "Feature Addition" },
    { value: "bug-fix", label: "Bug Fix / Rescue" },
    { value: "architecture", label: "Architecture Cleanup" },
    { value: "security", label: "Security Hardening" },
    { value: "other", label: "Other" },
  ]},
  { name: "needs_strategy_or_build", label: "Strategy, Build, or Both?", type: "select", placeholder: "Select one", options: [
    { value: "strategy", label: "Strategy only" },
    { value: "build", label: "Build only" },
    { value: "both", label: "Both" },
  ]},
  { name: "budget_range", label: "Budget Range", type: "select", placeholder: "Select budget", options: [
    { value: "under-1k", label: "Under $1,000" },
    { value: "1k-5k", label: "$1,000 – $5,000" },
    { value: "5k-10k", label: "$5,000 – $10,000" },
    { value: "10k-plus", label: "$10,000+" },
    { value: "not-sure", label: "Not sure yet" },
  ]},
  { name: "timeline", label: "Timeline", type: "select", placeholder: "Select timeline", options: [
    { value: "asap", label: "ASAP" },
    { value: "1-2-weeks", label: "1–2 weeks" },
    { value: "1-month", label: "1 month" },
    { value: "flexible", label: "Flexible" },
  ]},
  { name: "project_description", label: "Project Description", type: "textarea", placeholder: "Describe your project — what do you need built?", required: true, fullWidth: true },
  { name: "links_or_docs", label: "Links, Docs, or References", type: "textarea", placeholder: "Links, docs, mockups, or reference materials", fullWidth: true },
  { name: "notes", label: "Anything Else?", type: "textarea", placeholder: "Extra context, questions, or notes", fullWidth: true },
];

const faqItems = [
  { q: "What types of projects do you take?", a: "Web apps, MVPs, SaaS products, internal tools, AI integrations, security hardening, and architecture cleanup." },
  { q: "How soon do you respond?", a: "Typically within 48 hours for quote requests." },
  { q: "Do you offer fixed quotes?", a: "Yes, for well-defined scope. For exploratory work, I offer hourly Kode Sessions first." },
  { q: "Can I start with a session first?", a: "Absolutely. Many clients start with a Kode Session to define scope before moving to a full project." },
  { q: "Do you work with agencies?", a: "Yes. I work with agencies, founders, and teams of all sizes." },
];

export default function HireMePage() {
  React.useEffect(() => {
    try {
      trackEvent('view_item', {
        currency: 'USD',
        items: [{
          item_name: 'Hire Me',
          item_category: 'service',
          item_id: 'hire-me',
        }],
      });
    } catch (_e) { /* non-blocking */ }
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="HireMe" title="Hire Will Kode for Custom Projects" />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Hire Will Kode — Custom Projects",
        "description": "Custom development work, advanced fixes, scoped builds, architecture cleanup, and AI integrations from a 30-year developer.",
        "provider": { "@id": "https://kodebase.us/#organization" },
        "serviceType": "Custom Software Development",
        "areaServed": "Worldwide",
        "url": "https://kodebase.us/services/hire-me",
      }} />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://kodebase.us/services" },
          { "@type": "ListItem", "position": 3, "name": "Hire Me", "item": "https://kodebase.us/services/hire-me" },
        ],
      }} />

      <HMHero
        onPrimary={scrollToForm}
        onSecondary={scrollToHelpWith}
      />

      <HMHelpWith items={helpWith} />

      <HMStats />

      <HMBestFit />

      <HMProcess />

      <ServiceForm
        title="Request a Quote"
        subtitle="Tell me about your project and I'll get back to you within 48 hours with next steps."
        serviceType="Hire Me"
        fields={formFields}
        thankYouPath="/services/thank-you/inquiry"
        accentClass="bg-red-600 hover:bg-red-500"
        twoColumn
      />

      <ServiceFAQ items={faqItems} />

      <RelatedServices
        heading="Not ready for a full build?"
        subheading="Start smaller, or layer in support that fits your stage."
        items={[
          { label: "Live help", title: "Kode Sessions", desc: "Book 1-on-1 hours to plan or debug before committing to a full build.", href: "/services/kode-sessions" },
          { label: "Ongoing support", title: "KodeCare", desc: "Already built? Get monthly retainer hours for fixes, features, and growth.", href: "/services/kodecare" },
          { label: "About", title: "Meet Will Kode", desc: "30-year developer, certified Base44 Expert, OG Partner. See the full story.", href: "/About" },
        ]}
      />

      <ServiceCTA
        headline="Ready to ship something great?"
        subheadline="Send over your project details and I'll get back to you with next steps."
        buttons={[
          { label: "Request a quote", onClick: scrollToForm },
          { label: "Book a Kode Session instead", onClick: () => window.location.href = "/services/kode-sessions" },
        ]}
      />
    </div>
  );
}