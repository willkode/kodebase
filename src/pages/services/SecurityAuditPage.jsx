import React from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Lock, Eye, AlertTriangle, UserX, Database, Code, Server, ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServicePricingCards from "@/components/services/ServicePricingCards";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import AddToCartButton from "@/components/services/AddToCartButton";
import BuyNowModal from "@/components/services/BuyNowModal";
import { trackEvent } from "@/components/GoogleAnalytics";

const focusAreas = [
  { icon: Lock, title: "Role Enforcement", desc: "Admin, user, and custom role checks" },
  { icon: Database, title: "Entity Access Rules", desc: "RLS and data-level permissions" },
  { icon: Eye, title: "Public Data Exposure", desc: "Sensitive data visible to wrong users" },
  { icon: AlertTriangle, title: "Privilege Escalation", desc: "Users gaining unauthorized access" },
  { icon: UserX, title: "Unsafe Writes", desc: "Unprotected create/update/delete operations" },
  { icon: Shield, title: "Weak Ownership Rules", desc: "Records accessible across tenants" },
  { icon: Code, title: "Admin Exposure", desc: "Admin-only functions callable by users" },
  { icon: Server, title: "Insecure Functions", desc: "Backend functions without proper auth" },
];

export default function SecurityAuditPage() {
  const navigate = useNavigate();
  const [buyNow, setBuyNow] = React.useState(null);

  React.useEffect(() => {
    try {
      trackEvent('view_item', {
        currency: 'USD',
        items: [{
          item_name: 'Security Audit + Fix',
          item_category: 'service',
          item_id: 'security-audit',
        }],
      });
    } catch (_e) { /* non-blocking */ }
  }, []);

  const scrollToPricing = () => document.querySelector('.pricing-section')?.scrollIntoView({ behavior: "smooth" });

  const handleBuyNow = (packageType) => {
    setBuyNow({
      service: "security-audit",
      packageType,
      title: packageType === "audit" ? "Security Audit" : "Security Audit + Fix",
      price: packageType === "audit" ? 50 : 125,
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="SecurityAudit" title="Security Audit + Fix for Vibe-Coded Apps" />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Security Audit + Fix",
        "description": "Security-focused review of your Base44 app — RLS rules, auth, role enforcement, data exposure, and backend function security.",
        "provider": { "@id": "https://kodebase.us/#organization" },
        "serviceType": "Application Security Audit",
        "areaServed": "Worldwide",
        "url": "https://kodebase.us/services/security-audit",
        "offers": [
          { "@type": "Offer", "name": "Security Audit", "price": "50", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://kodebase.us/services/security-audit" },
          { "@type": "Offer", "name": "Security Audit + Fix", "price": "125", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://kodebase.us/services/security-audit" }
        ]
      }} />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://kodebase.us/services" },
          { "@type": "ListItem", "position": 3, "name": "Security Audit + Fix", "item": "https://kodebase.us/services/security-audit" }
        ]
      }} />

      <ServiceHero
        badge="Security-Focused Audit"
        badgeIcon={Shield}
        headline="Security Audit + Fix for"
        highlightedText="Vibe-Coded Apps"
        subheadline="Find auth, access, role, and data exposure issues before they become real problems."
        priceCallout="Security Audit — $50  |  Security Audit + Fix — $125"
        buttons={[
          { label: "Start Security Audit", onClick: () => handleBuyNow("audit") },
          { label: "Get Audit + Fix", onClick: () => handleBuyNow("audit-fix") },
        ]}
      />

      <ServiceIncludes title="What This Service Focuses On" items={focusAreas} />

      <ServiceBestFit items={[
        "Apps with users",
        "Apps with admin roles",
        "Apps storing customer data",
        "Internal tools with sensitive data",
        "Builders getting ready to launch",
      ]} />

      <div className="pricing-section">
        <ServicePricingCards cards={[
          {
            icon: Eye, title: "Security Audit", subtitle: "Report + prompts", price: "$50", priceNote: "one-time",
            features: ["RLS & permission review", "Auth flow analysis", "Data exposure check", "Vulnerability report", "Fix prompts included"],
            ctaLabel: "Buy Now", onCTA: () => handleBuyNow("audit"),
          },
          {
            icon: Lock, title: "Security Audit + Fix", subtitle: "Report + remediation", price: "$125", priceNote: "one-time",
            features: ["Everything in Security Audit", "All vulnerabilities patched", "RLS rules fixed", "Verified secure after fix"],
            ctaLabel: "Buy Now", onCTA: () => handleBuyNow("audit-fix"), featured: true, badge: "Recommended",
          },
        ]} />
      </div>

      <ServiceProcess steps={[
        { title: "Choose your package", desc: "Security Audit or Security Audit + Fix." },
        { title: "Fill out the intake form", desc: "Share your app details and security concerns." },
        { title: "Submit your app details", desc: "Provide URL and optional login access." },
        { title: "Pay", desc: "Payment link sent after submission." },
        { title: "Review starts", desc: "Security-focused analysis begins immediately." },
        { title: "Receive findings", desc: "Detailed report with severity levels and fix prompts." },
      ]} />

      <ServiceFAQ items={[
        { q: "Is this different from ER Service?", a: "Yes. ER Service is a general app audit covering bugs, UI, and code quality. Security Audit focuses specifically on auth, permissions, data exposure, and attack surface." },
        { q: "What security issues do you look for?", a: "RLS misconfigurations, missing auth checks, privilege escalation, public data exposure, unsafe writes, and insecure backend functions." },
        { q: "Do I need to provide login access?", a: "It helps for a deeper review, but we can work with screenshots and app URLs too." },
        { q: "Can I buy the audit now and fixes later?", a: "Yes. Start with the audit, then add the fix package anytime." },
        { q: "Will this help before launch?", a: "Absolutely. This is the best time to catch security issues — before real users are affected." },
      ]} />

      <ServiceCTA
        headline="Lock down your app before problems grow."
        buttons={[
          { label: "Start Security Audit", onClick: scrollToPricing },
          { label: "Get Audit + Fix", onClick: scrollToPricing },
        ]}
      />

      <BuyNowModal
        open={!!buyNow}
        onClose={() => setBuyNow(null)}
        service={buyNow?.service}
        packageType={buyNow?.packageType}
        title={buyNow?.title}
        price={buyNow?.price}
        notesLabel="App URL and any specific security concerns (optional)"
      />

      {/* Free tools cross-link */}
      <section className="pb-20 -mt-4">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 text-center">
            <p className="text-gray-300 text-sm mb-3">
              Want to scan for free first?
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href="/kodeaudit" className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-semibold text-sm">
                Run a free KodeAudit <ArrowRight className="w-4 h-4" />
              </a>
              <span className="text-gray-700">·</span>
              <a href="/Sentinel" className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-semibold text-sm">
                Set up free Sentinel monitoring <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}