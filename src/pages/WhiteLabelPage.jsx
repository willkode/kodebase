import React from "react";
import { Layers, Code, Shield, Zap, Users, Rocket, Eye, Settings } from "lucide-react";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import ServiceForm from "@/components/services/ServiceForm";

const scrollToForm = () => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" });

const includes = [
  { icon: Code, title: "Full App Development", desc: "Complete builds under your brand name" },
  { icon: Layers, title: "Your Brand, Our Build", desc: "All deliverables branded as your agency" },
  { icon: Shield, title: "Security Built In", desc: "Every project follows security best practices" },
  { icon: Zap, title: "Fast Turnaround", desc: "AI-accelerated development for quick delivery" },
  { icon: Users, title: "Client-Ready Handoff", desc: "Documentation and assets ready for your client" },
  { icon: Eye, title: "Fully Confidential", desc: "NDA-backed, completely behind the scenes" },
  { icon: Settings, title: "Ongoing Support", desc: "Maintenance and updates available post-launch" },
  { icon: Rocket, title: "Scalable Partnership", desc: "From one-off projects to ongoing retainers" },
];

const formFields = [
  { name: "full_name", placeholder: "Full Name", required: true },
  { name: "email", type: "email", placeholder: "Email Address", required: true },
  { name: "company_name", placeholder: "Your Agency / Company Name", required: true },
  { name: "website", placeholder: "Your Website URL" },
  { name: "client_type", type: "select", placeholder: "What kind of clients do you serve?", options: [
    { value: "smb", label: "Small Businesses" },
    { value: "startups", label: "Startups & Founders" },
    { value: "enterprise", label: "Enterprise / Corporate" },
    { value: "mixed", label: "Mixed / All Types" },
  ]},
  { name: "project_volume", type: "select", placeholder: "Expected project volume", options: [
    { value: "1-2", label: "1–2 projects to start" },
    { value: "3-5", label: "3–5 projects / quarter" },
    { value: "ongoing", label: "Ongoing retainer partnership" },
    { value: "not-sure", label: "Not sure yet" },
  ]},
  { name: "budget_range", type: "select", placeholder: "Typical project budget range", options: [
    { value: "under-5k", label: "Under $5,000" },
    { value: "5k-15k", label: "$5,000 – $15,000" },
    { value: "15k-50k", label: "$15,000 – $50,000" },
    { value: "50k-plus", label: "$50,000+" },
    { value: "varies", label: "Varies" },
  ]},
  { name: "project_types", type: "select", placeholder: "What types of projects?", options: [
    { value: "web-apps", label: "Web Applications" },
    { value: "mvps", label: "MVPs / Prototypes" },
    { value: "saas", label: "SaaS Products" },
    { value: "internal-tools", label: "Internal Tools" },
    { value: "ai-integrations", label: "AI Integrations" },
    { value: "mixed", label: "All of the above" },
  ]},
  { name: "message", type: "textarea", placeholder: "Tell us about your agency and what you're looking for in a white label partner...", required: true },
];

export default function WhiteLabelPage() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="WhiteLabel" title="White Label Development Services — KodeBase" />

      <ServiceHero
        badge="White Label Services"
        badgeIcon={Layers}
        headline="White Label"
        highlightedText="Development Partner"
        subheadline="Expand your agency's offerings with a trusted development partner. We build under your brand — your clients never know we exist."
        buttons={[
          { label: "Start a Partnership", onClick: scrollToForm },
          { label: "Learn More", onClick: () => document.getElementById("includes")?.scrollIntoView({ behavior: "smooth" }) },
        ]}
      />

      <div id="includes">
        <ServiceIncludes title="What You Get" items={includes} />
      </div>

      <ServiceBestFit items={[
        "Agencies that need reliable dev capacity",
        "Consultants selling apps to their clients",
        "Freelancers who want to offer full-stack builds",
        "Startups needing a behind-the-scenes technical team",
        "Marketing agencies expanding into tech services",
      ]} />

      {/* Stats */}
      <section className="py-12 border-y border-gray-800/50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 max-w-4xl mx-auto">
            {[
              { value: "30+", label: "Years Experience" },
              { value: "130+", label: "Apps Built" },
              { value: "100%", label: "Confidential" },
              { value: "NDA", label: "Protected" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceProcess steps={[
        { title: "Reach out", desc: "Tell us about your agency and the types of projects you handle." },
        { title: "Partnership call", desc: "We discuss scope, pricing models, and communication workflow." },
        { title: "NDA & agreement", desc: "Sign a confidentiality agreement and partnership terms." },
        { title: "Send us work", desc: "Forward client projects and we build under your brand." },
        { title: "Deliver to your client", desc: "You present the finished product — we stay invisible." },
      ]} />

      <ServiceForm
        title="Start a White Label Partnership"
        serviceType="White Label"
        fields={formFields}
        thankYouPath="/services/thank-you/inquiry"
        accentClass="bg-red-600 hover:bg-red-700"
      />

      <ServiceFAQ items={[
        { q: "Will my clients know you're involved?", a: "Never. Everything is built under your brand with full NDA protection. We don't list white label work in our portfolio." },
        { q: "What platforms do you build on?", a: "Primarily Base44, React, and modern web stacks. We specialize in AI-powered applications and rapid MVPs." },
        { q: "How does pricing work?", a: "We offer per-project pricing and retainer packages. You set your own markup with your clients." },
        { q: "What's the typical turnaround?", a: "Most MVPs and standard apps are delivered in 1–4 weeks depending on complexity." },
        { q: "Can I try with one project first?", a: "Absolutely. Most partnerships start with a single project before scaling up." },
        { q: "Do you handle ongoing maintenance?", a: "Yes. We offer post-launch support and maintenance packages that you can resell to your clients." },
      ]} />

      <ServiceCTA
        headline="Ready to scale your agency with a trusted dev partner?"
        buttons={[
          { label: "Start a Partnership", onClick: scrollToForm },
          { label: "Book a Call Instead", onClick: () => window.location.href = "/services/kode-sessions" },
        ]}
      />
    </div>
  );
}