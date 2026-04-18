import React from "react";
import { BookOpen, Boxes, Shield, GitBranch, Zap, Code, Database, Sparkles } from "lucide-react";
import { createPageUrl } from "@/utils";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

const goToTool = () => window.location.href = createPageUrl("APILibrary");

const items = [
  { icon: Boxes, title: "500+ Ready-to-Use APIs", desc: "Pre-configured integration prompts for Stripe, SendGrid, Slack, GitHub, and hundreds more." },
  { icon: Shield, title: "Security Best Practices", desc: "Every integration includes authentication, error handling, and security recommendations." },
  { icon: GitBranch, title: "Customizable Templates", desc: "Answer a few questions and get a tailored integration prompt." },
  { icon: Zap, title: "Instant Integration", desc: "Copy, paste, and deploy. No more reading through pages of API docs." },
  { icon: Code, title: "Auth Flow Guidance", desc: "OAuth, API keys, JWT — all handled with clear patterns." },
  { icon: Database, title: "Webhook Setup", desc: "Validation, signature verification, and retry logic included." },
  { icon: Sparkles, title: "Rate Limiting Patterns", desc: "Production-ready strategies for every integration." },
  { icon: BookOpen, title: "Multiple Languages", desc: "Scaffolding for JavaScript, Python, and more." },
];

export default function APILibraryLP() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="APILibraryLP" title="API Library — 500+ Ready-to-Use Integration Prompts" />

      <ServiceHero
        badge="500+ API Integrations"
        badgeIcon={Database}
        headline="Integrate any API"
        highlightedText="in minutes"
        subheadline="Stop wasting hours reading API docs. Get production-ready integration code with proper authentication, error handling, and best practices for 500+ popular APIs."
        priceCallout="Free — Browse All 500+ Integrations"
        buttons={[
          { label: "Browse API Library", onClick: goToTool },
          { label: "How It Works", onClick: () => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" }) },
        ]}
      />

      <ServiceIncludes title="What You Get" items={items} />

      <ServiceBestFit items={[
        "Developers integrating third-party APIs",
        "Vibe coders who skip the docs",
        "Teams standardizing integration patterns",
        "Base44 and Lovable builders",
        "Anyone tired of 'hello world' API examples",
      ]} />

      <div id="process">
        <ServiceProcess steps={[
          { title: "Find your API", desc: "Search 500+ popular integrations." },
          { title: "Configure it", desc: "Answer a few questions about your use case." },
          { title: "Get your prompt", desc: "Tailored integration code with security best practices." },
          { title: "Copy-paste it", desc: "Drop it straight into your AI assistant." },
          { title: "Ship it", desc: "Production-ready with testing and error handling included." },
        ]} />
      </div>

      <ServiceFAQ items={[
        { q: "Is it really free?", a: "Yes. All 500+ API integrations are completely free to use." },
        { q: "Which APIs are covered?", a: "Stripe, SendGrid, Slack, GitHub, Twilio, OpenAI, and 500+ others. New integrations added weekly." },
        { q: "Does it work with any platform?", a: "Yes. Integration prompts work with Base44, Lovable, Cursor, and any AI coding tool." },
        { q: "Are security best practices included?", a: "Yes. Every integration covers auth, error handling, rate limiting, and secret management." },
      ]} />

      <ServiceCTA
        headline="Ready to integrate faster?"
        subheadline="Join thousands of developers integrating APIs in minutes instead of hours."
        buttons={[
          { label: "Browse API Library", onClick: goToTool },
          { label: "Browse All Tools", onClick: () => window.location.href = "/Tools" },
        ]}
      />
    </div>
  );
}