import React from "react";
import { Bug, Shield, Code, Wrench, FileText, Search, AlertTriangle, Layers, CheckCircle2 } from "lucide-react";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServicePricingCards from "@/components/services/ServicePricingCards";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import ServiceForm from "@/components/services/ServiceForm";

const scrollToForm = () => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" });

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
];

const formFields = [
  { name: "full_name", placeholder: "Full Name", required: true },
  { name: "email", type: "email", placeholder: "Email Address", required: true },
  { name: "app_name", placeholder: "App Name", required: true },
  { name: "app_url", placeholder: "App URL", required: true },
  { name: "platform", placeholder: "Platform (Base44, etc.)" },
  { name: "selected_package", type: "select", placeholder: "Select Package", options: [
    { value: "audit", label: "Audit Only ($50)" },
    { value: "audit-fix", label: "Audit + Fix ($125)" },
  ]},
  { name: "issue_summary", type: "textarea", placeholder: "Describe known issues or what feels off", required: true },
  { name: "focus_area", placeholder: "Any specific focus area? (e.g. security, UI, performance)" },
  { name: "has_test_login", type: "select", placeholder: "Can you provide test login?", options: [
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" },
    { value: "maybe", label: "Maybe — need to discuss" },
  ]},
  { name: "screenshots_or_notes", type: "textarea", placeholder: "Screenshots, links, or additional notes" },
];

export default function ERServicePage() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="ERService" title="ER Service — Fast App Audit + Fix Prompts" />

      <ServiceHero
        badge="Professional App Audit"
        badgeIcon={Bug}
        headline="ER Service: Fast App Audit +"
        highlightedText="Fix Prompts"
        subheadline="I scan your app, identify issues, and deliver a report with prompts to fix them."
        priceCallout="Audit Only — $50  |  Audit + Fix — $125"
        buttons={[
          { label: "Start Audit", onClick: scrollToForm },
          { label: "Order Audit + Fix", onClick: scrollToForm },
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

      <ServicePricingCards cards={[
        {
          icon: FileText, title: "Audit Only", subtitle: "Report + prompts", price: "$50", priceNote: "one-time",
          features: ["Complete app review", "All issues identified", "Detailed report", "Copy-paste fix prompts", "Recommended next steps"],
          ctaLabel: "Buy Audit", onCTA: scrollToForm,
        },
        {
          icon: Wrench, title: "Audit + Fix", subtitle: "Report + direct fix implementation", price: "$125", priceNote: "one-time",
          features: ["Everything in Audit Only", "Will fixes all issues found", "Same-day turnaround", "Verified working after fix"],
          ctaLabel: "Buy Audit + Fix", onCTA: scrollToForm, featured: true, badge: "Most Popular",
        },
      ]} />

      <ServiceProcess steps={[
        { title: "Choose your package", desc: "Audit Only or Audit + Fix." },
        { title: "Fill out the intake form", desc: "Share your app details and known issues." },
        { title: "Submit your app details", desc: "Provide URL and optional login access." },
        { title: "Pay", desc: "Payment link sent after submission." },
        { title: "Receive confirmation", desc: "Audit begins immediately." },
        { title: "Get your report", desc: "Detailed findings with fix prompts delivered." },
      ]} />

      <ServiceForm
        title="Request an Audit"
        serviceType="ER Service"
        fields={formFields}
        thankYouPath="/services/thank-you/audit"
        stripeConfig={(formData) => {
          const prices = { "audit": 5000, "audit-fix": 12500 };
          const labels = { "audit": "ER Service — Audit Only", "audit-fix": "ER Service — Audit + Fix" };
          const amount = prices[formData.selected_package];
          if (!amount) return null;
          return { service_name: labels[formData.selected_package], amount_cents: amount };
        }}
      />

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
          { label: "Start Audit", onClick: scrollToForm },
          { label: "Buy Audit + Fix", onClick: scrollToForm },
        ]}
      />
    </div>
  );
}