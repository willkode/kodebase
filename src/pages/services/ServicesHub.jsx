import React from "react";
import { Video, Bug, Shield, Lock, Rocket, Heart, Target, ScanSearch, Megaphone, TrendingUp } from "lucide-react";
import SEO from "@/components/SEO";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import SchemaMarkup from "@/components/SchemaMarkup";
import { promptPackages } from "@/lib/promptPackages";
import { trackEvent } from "@/components/GoogleAnalytics";

import SHHero from "@/components/services-redesign/SHHero";
import SHServicesGrid from "@/components/services-redesign/SHServicesGrid";
import SHPromptPackages from "@/components/services-redesign/SHPromptPackages";
import SHGuide from "@/components/services-redesign/SHGuide";
import SHPricingTable from "@/components/services-redesign/SHPricingTable";
import SHProcess from "@/components/services-redesign/SHProcess";
import SalesConciergeLauncher from "@/components/agents/launchers/SalesConciergeLauncher";

const services = [
  { icon: Video, title: "Kode Sessions", desc: "Live calls where you book time with Will to build, debug, and improve your apps.", price: "From $75/hr", cta: "Book Now", path: "/services/kode-sessions", color: "purple", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/6db95f704_generated_image.png" },
  { icon: Bug, title: "ER Service", desc: "Fast app audit with a report and prompts to fix issues.", price: "From $50", cta: "Start Audit", path: "/services/er-service", color: "orange", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/91aa1c88d_generated_image.png" },
  { icon: Shield, title: "Security Audit + Fix", desc: "Security-focused review for auth, access, roles, and data exposure issues.", price: "From $50", cta: "Start Security Audit", path: "/services/security-audit", color: "emerald", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/79fd6a99a_generated_image.png" },
  { icon: TrendingUp, title: "SEO Audit + Fix", desc: "Full SEO audit with a report and fix prompts. Backed by 10 years of SEO experience.", price: "From $50", cta: "Start SEO Audit", path: "/services/seo-audit", color: "green", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/86034792a_generated_image.png" },
  { icon: Lock, title: "Sentinel Pro", desc: "Custom Sentinel setup plus security hardening for serious apps.", price: "$250", cta: "Apply Now", path: "/services/sentinel-pro", color: "red", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/a89ae3f21_generated_image.png" },
  { icon: Rocket, title: "Hire Me", desc: "Custom project work, advanced fixes, and scoped development.", price: "Custom Quote", cta: "Request a Quote", path: "/services/hire-me", color: "blue", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/d522881ff_generated_image.png" },
  { icon: Heart, title: "KodeCare", desc: "Monthly support retainers for ongoing development, fixes, and growth.", price: "From $500/mo", cta: "Learn More", path: "/services/kodecare", color: "pink", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/69f07002a_generated_image.png" },
  { icon: Target, title: "Go To Market", desc: "Live strategy sessions to build your Reddit, LinkedIn, and X audience without looking spammy.", price: "$100/hr", cta: "Book Now", path: "/services/go-to-market", color: "teal", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/e7058d6a7_generated_image.png" },
  { icon: Megaphone, title: "AI Social Media Command Center", desc: "AI-powered social media management built directly into your Base44 app — content, scheduling, and analytics in one place.", price: "Custom", cta: "Learn More", path: "/services/social-media-command-center", color: "purple", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/e7058d6a7_generated_image.png" },
  { icon: ScanSearch, title: "RLS Scanner", desc: "Paste your Base44 API key and instantly visualize every entity's RLS rules — catch the security holes the built-in scanner misses.", price: "Free", cta: "Run Scanner", path: "/rls-auditor", color: "cyan", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/6ff246143_generated_image.png" },
];

const pricingSummary = [
  { name: "Kode Sessions", price: "$75/hr" },
  { name: "Monthly Retainer", price: "$50/hr (10hr min)" },
  { name: "ER Service", price: "$50" },
  { name: "ER Audit + Fix", price: "$125" },
  { name: "Security Audit", price: "$50" },
  { name: "Security Audit + Fix", price: "$125" },
  { name: "SEO Audit", price: "$50" },
  { name: "SEO Audit + Fix", price: "$125" },
  { name: "Sentinel Pro", price: "$250" },
  { name: "Hire Me", price: "Custom Quote" },
  { name: "KodeCare 10", price: "$500/mo" },
  { name: "KodeCare 20", price: "$1,000/mo" },
  { name: "KodeCare 40", price: "$2,000/mo" },
  { name: "Go To Market", price: "$100/hr" },
  { name: "RLS Scanner", price: "Free" },
];

const guidePairs = [
  { need: "Need live help building or debugging?", answer: "Kode Sessions", path: "/services/kode-sessions" },
  { need: "Need a quick app review?", answer: "ER Service", path: "/services/er-service" },
  { need: "Concerned about security?", answer: "Security Audit + Fix", path: "/services/security-audit" },
  { need: "Want more search traffic?", answer: "SEO Audit + Fix", path: "/services/seo-audit" },
  { need: "Want premium monitoring setup?", answer: "Sentinel Pro", path: "/services/sentinel-pro" },
  { need: "Need custom work?", answer: "Hire Me", path: "/services/hire-me" },
  { need: "Need ongoing monthly support?", answer: "KodeCare", path: "/services/kodecare" },
  { need: "Need help getting your first users?", answer: "Go To Market", path: "/services/go-to-market" },
  { need: "Want to audit your app's RLS security rules?", answer: "RLS Scanner", path: "/rls-auditor" },
];

const faqItems = [
  { q: "Which service should I choose?", a: "If you need live help, go with Kode Sessions. If you want a review of your app, ER Service is the fastest option. For security-specific issues, choose Security Audit. For full security setup, Sentinel Pro. For anything custom, use Hire Me." },
  { q: "Do I need to use Base44?", a: "Most services are optimized for Base44 apps, but Hire Me projects can involve other platforms as well." },
  { q: "Do you work on existing apps only?", a: "No. Sessions and Hire Me work for new builds too. Audits require an existing app to review." },
  { q: "How fast do you deliver?", a: "Sessions are live and scheduled within days. Audits are typically delivered within 24–48 hours. Custom projects depend on scope." },
  { q: "What happens after I pay?", a: "You'll receive a confirmation email with next steps. For audits, the review begins immediately. For sessions, you'll get scheduling links." },
  { q: "Can I add fixes later?", a: "Yes. You can start with an audit-only package and upgrade to include fixes at any time." },
];

export default function ServicesHub() {
  // GA4: view_item_list — fire once on mount
  React.useEffect(() => {
    try {
      trackEvent('view_item_list', {
        item_list_name: 'Services Hub',
        items: services.map((s, i) => ({
          item_name: s.title,
          item_category: 'service',
          index: i,
        })),
      });
    } catch (_e) { /* non-blocking */ }
  }, []);

  const handleSelectService = (s) => {
    try {
      trackEvent('select_item', {
        item_list_name: 'Services Hub',
        items: [{
          item_name: s.title,
          item_category: 'service',
        }],
      });
    } catch (_e) { /* non-blocking */ }
  };

  const handleSelectPromptPackage = (p) => {
    try {
      trackEvent('select_item', {
        item_list_name: 'Prompt Packages (Hub)',
        items: [{
          item_name: p.name,
          item_category: 'prompt_package',
        }],
      });
    } catch (_e) { /* non-blocking */ }
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="Services" title="Services — Work With Will Kode" />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "KodeBase Services",
        "description": "Live coding sessions, app audits, security reviews, and custom build help for vibe coders and founders.",
        "itemListElement": services.map((s, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "url": `https://kodebase.us${s.path}`,
          "name": s.title
        }))
      }} />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://kodebase.us/services" }
        ]
      }} />

      <SHHero serviceCount={services.length} />

      <SHServicesGrid services={services} onSelect={handleSelectService} />

      <SHPromptPackages packages={promptPackages} onSelect={handleSelectPromptPackage} />

      <SHGuide pairs={guidePairs} />

      <SHPricingTable items={pricingSummary} />

      <SHProcess />

      <ServiceFAQ items={faqItems} />

      <ServiceCTA
        headline="Need help right now?"
        buttons={[
          { label: "Book a Kode Session", onClick: () => window.location.href = "/services/kode-sessions" },
          { label: "Start an ER Audit", onClick: () => window.location.href = "/services/er-service" },
        ]}
      />
      <SalesConciergeLauncher />
    </div>
  );
}