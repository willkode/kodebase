import React from "react";
import { Rocket, Code, Users, Zap, Wrench, Shield, Sparkles, Monitor } from "lucide-react";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import ServiceForm from "@/components/services/ServiceForm";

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
  { name: "full_name", placeholder: "Full Name", required: true },
  { name: "email", type: "email", placeholder: "Email Address", required: true },
  { name: "company_name", placeholder: "Company Name" },
  { name: "project_name", placeholder: "Project Name", required: true },
  { name: "project_type", type: "select", placeholder: "Project Type", options: [
    { value: "new-build", label: "New Build" },
    { value: "feature-add", label: "Feature Addition" },
    { value: "bug-fix", label: "Bug Fix / Rescue" },
    { value: "architecture", label: "Architecture Cleanup" },
    { value: "security", label: "Security Hardening" },
    { value: "other", label: "Other" },
  ]},
  { name: "budget_range", type: "select", placeholder: "Budget Range", options: [
    { value: "under-1k", label: "Under $1,000" },
    { value: "1k-5k", label: "$1,000 – $5,000" },
    { value: "5k-10k", label: "$5,000 – $10,000" },
    { value: "10k-plus", label: "$10,000+" },
    { value: "not-sure", label: "Not sure yet" },
  ]},
  { name: "timeline", type: "select", placeholder: "Timeline", options: [
    { value: "asap", label: "ASAP" },
    { value: "1-2-weeks", label: "1–2 weeks" },
    { value: "1-month", label: "1 month" },
    { value: "flexible", label: "Flexible" },
  ]},
  { name: "project_description", type: "textarea", placeholder: "Describe your project — what do you need built?", required: true },
  { name: "links_or_docs", type: "textarea", placeholder: "Links, docs, mockups, or reference materials" },
  { name: "needs_strategy_or_build", type: "select", placeholder: "Do you need strategy, build, or both?", options: [
    { value: "strategy", label: "Strategy only" },
    { value: "build", label: "Build only" },
    { value: "both", label: "Both" },
  ]},
  { name: "notes", type: "textarea", placeholder: "Anything else?" },
];

export default function HireMePage() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="HireMe" title="Hire Will Kode for Custom Projects" />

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
        serviceType="Hire Me"
        fields={formFields}
        thankYouPath="/services/thank-you/inquiry"
        accentClass="bg-red-600 hover:bg-red-500"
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