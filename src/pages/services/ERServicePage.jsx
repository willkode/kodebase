import React from "react";
import { useNavigate } from "react-router-dom";
import { Bug, Shield, Code, Wrench, FileText, Search, AlertTriangle, Layers, CheckCircle2, Trash2, Lock, Activity, Smartphone, Monitor, ScanSearch } from "lucide-react";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServicePricingCards from "@/components/services/ServicePricingCards";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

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

const specializedAudits = [
  {
    icon: Code,
    title: "Code Quality Scanner + Report",
    desc: "AI-assisted deep scan of your codebase for quality issues, anti-patterns, unused code, and maintainability problems. Delivered as a structured report with fix prompts.",
    price: "$50",
    key: "code-quality",
  },
  {
    icon: Trash2,
    title: "Codebase Cleanup & Lean Optimization Audit",
    desc: "Identify bloat, dead code, redundant logic, and over-engineered patterns. Includes recommendations for leaner, faster app architecture.",
    price: "$75",
    key: "cleanup-audit",
  },
  {
    icon: Lock,
    title: "RLS Audit + Fix",
    desc: "Full review of your Row Level Security rules, access control, and permissions logic. Issues found are fixed directly — not just reported.",
    price: "$75",
    key: "rls-audit",
  },
  {
    icon: Activity,
    title: "Advanced Error Logging & Debugging",
    desc: "Track down hard-to-find bugs, silent failures, and runtime errors. Includes log review, error tracing, and implemented fixes.",
    price: "$75",
    key: "error-logging",
  },
  {
    icon: Smartphone,
    title: "Mobile Optimization Audit + Fix",
    desc: "Test and fix mobile responsiveness, touch targets, layout breakpoints, and UX issues across screen sizes. Issues are fixed, not just documented.",
    price: "$75",
    key: "mobile-audit",
  },
  {
    icon: Monitor,
    title: "Base44 Desktop UI Audit + Fix",
    desc: "Focused review of your desktop UI — layout, spacing, visual hierarchy, and design consistency. All identified issues are fixed directly.",
    price: "$75",
    key: "desktop-ui-audit",
  },
];

export default function ERServicePage() {
  const navigate = useNavigate();

  const scrollToPricing = () => document.querySelector('.pricing-section')?.scrollIntoView({ behavior: "smooth" });

  const handleAddToCart = (packageType) => {
    const prices = {
      "audit": 50,
      "audit-fix": 125,
      "code-quality": 50,
      "cleanup-audit": 75,
      "rls-audit": 75,
      "error-logging": 75,
      "mobile-audit": 75,
      "desktop-ui-audit": 75,
    };
    const titles = {
      "audit": "ER Service Audit",
      "audit-fix": "ER Service Audit + Fix",
      "code-quality": "Code Quality Scanner + Report",
      "cleanup-audit": "Codebase Cleanup & Lean Optimization Audit",
      "rls-audit": "RLS Audit + Fix",
      "error-logging": "Advanced Error Logging & Debugging",
      "mobile-audit": "Mobile Optimization Audit + Fix",
      "desktop-ui-audit": "Base44 Desktop UI Audit + Fix",
    };
    const serviceData = {
      service: "er-service",
      package: packageType,
      title: titles[packageType],
      price: prices[packageType],
    };
    sessionStorage.setItem("serviceToOrder", JSON.stringify(serviceData));
    navigate("/cart");
  };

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
          ctaLabel: "Buy Audit", onCTA: () => handleAddToCart("audit"),
        },
        {
          icon: Wrench, title: "Audit + Fix", subtitle: "Report + direct fix implementation", price: "$125", priceNote: "one-time",
          features: ["Everything in Audit Only", "Will fixes all issues found", "Same-day turnaround", "Verified working after fix"],
          ctaLabel: "Buy Audit + Fix", onCTA: () => handleAddToCart("audit-fix"), featured: true, badge: "Most Popular",
        },
      ]} />
      </div>

      {/* Specialized Audits */}
      <section className="py-16 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-3">Specialized Audits</h2>
            <p className="text-gray-400 max-w-xl mx-auto">Targeted deep-dives into specific areas of your app. Each audit includes direct fixes — not just a report.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {specializedAudits.map((audit) => {
              const Icon = audit.icon;
              return (
                <div key={audit.key} className="bg-[#161b22] border border-gray-800 rounded-xl p-6 flex flex-col hover:border-gray-700 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-red-500/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-red-400" />
                    </div>
                    <h3 className="text-white font-bold text-sm leading-snug">{audit.title}</h3>
                  </div>
                  <p className="text-gray-400 text-xs leading-relaxed flex-1 mb-5">{audit.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-white font-bold text-lg">{audit.price}</span>
                    <button
                      onClick={() => handleAddToCart(audit.key)}
                      className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ServiceProcess steps={[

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
    </div>
  );
}