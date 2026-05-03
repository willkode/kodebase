import React from "react";
import { Rocket, Code, Users, Zap, Wrench, Shield, Sparkles, Monitor } from "lucide-react";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import ServiceForm from "@/components/services/ServiceForm";
import { trackEvent } from "@/components/GoogleAnalytics";

const scrollToForm = () => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" });

const helpWith = [
  { icon: Code, title: "Custom App Builds", desc: "Full-stack apps from scratch" },
  { icon: Wrench, title: "Architecture Cleanup", desc: "Restructure messy codebases" },
  { icon: Zap, title: "Feature Development", desc: "Build specific features fast" },
  { icon: Monitor, title: "Debugging & Rescue", desc: "Fix broken or stuck projects" },
  { icon: Sparkles, title: "Advanced Prompts", desc: "Complex AI prompt systems" },
  { icon: Shield, title: "Security Hardening", desc: "Lock down your app properly" },
  { icon: Rocket, title: "Product Strategy", desc: "Plan your build before you code" },
  { icon: Users, title: "UI & Workflow", desc: "Refine user experience and flows" },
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
        "url": "https://kodebase.us/services/hire-me"
      }} />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://kodebase.us/services" },
          { "@type": "ListItem", "position": 3, "name": "Hire Me", "item": "https://kodebase.us/services/hire-me" }
        ]
      }} />

      <ServiceHero
        badge="Custom Development"
        badgeIcon={Rocket}
        headline="Hire Will Kode for"
        highlightedText="Custom Projects"
        subheadline="Need custom help beyond audits and live sessions? Tell me what you're building and I'll quote the work."
        priceCallout="Custom Quote — Based on scope & timeline"
        buttons={[
          { label: "Request a Quote", onClick: scrollToForm },
          { label: "Tell Me About Your Project", onClick: scrollToForm },
        ]}
      />

      <ServiceIncludes title="What I Help With" items={helpWith} />

      {/* Experience Stats — matches service-page card style */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-10">30 Years of Experience Behind Every Project</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { value: "30+", label: "Years Experience" },
              { value: "130+", label: "Apps Built" },
              { value: "500+", label: "Clients Served" },
              { value: "16+", label: "Years Marketing" },
            ].map((stat, i) => (
              <div key={i} className="bg-[#161b22] border border-gray-800 rounded-xl p-6 text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent mb-2">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceBestFit items={[
        "Ongoing project work",
        "Complex builds",
        "Larger fixes",
        "Teams needing expert help",
        "Founders who need hands-on guidance",
      ]} />

      <ServiceProcess steps={[
        { title: "Submit your project details", desc: "Fill out the intake form with everything you need." },
        { title: "Will reviews the scope", desc: "Assessment of requirements and feasibility." },
        { title: "If it's a fit, we connect", desc: "Schedule a call or move straight to quote." },
        { title: "Proposal and timeline shared", desc: "Clear scope, pricing, and delivery timeline." },
        { title: "Work begins", desc: "Kick off development once approved." },
      ]} />

      <ServiceForm
        title="Request a Quote"
        subtitle="Tell me about your project and I'll get back to you within 48 hours with next steps."
        serviceType="Hire Me"
        fields={formFields}
        thankYouPath="/services/thank-you/inquiry"
        accentClass="bg-red-600 hover:bg-red-500"
        twoColumn
      />

      <ServiceFAQ items={[
        { q: "What types of projects do you take?", a: "Web apps, MVPs, SaaS products, internal tools, AI integrations, security hardening, and architecture cleanup." },
        { q: "How soon do you respond?", a: "Typically within 48 hours for quote requests." },
        { q: "Do you offer fixed quotes?", a: "Yes, for well-defined scope. For exploratory work, I offer hourly Kode Sessions first." },
        { q: "Can I start with a session first?", a: "Absolutely. Many clients start with a Kode Session to define scope before moving to a full project." },
        { q: "Do you work with agencies?", a: "Yes. I work with agencies, founders, and teams of all sizes." },
      ]} />

      <ServiceCTA
        headline="Need custom help? Send over your project and I'll review it."
        buttons={[
          { label: "Request a Quote", onClick: scrollToForm },
          { label: "Book a Kode Session Instead", onClick: () => window.location.href = "/services/kode-sessions" },
        ]}
      />
    </div>
  );
}