import React from "react";
import { Shield, Lock, Eye, AlertTriangle, UserX, Database, Code, Server } from "lucide-react";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import BuyNowModal from "@/components/services/BuyNowModal";
import { trackEvent } from "@/components/GoogleAnalytics";

import SAHero from "@/components/security-audit-redesign/SAHero";
import SAFocusAreas from "@/components/security-audit-redesign/SAFocusAreas";
import SABestFit from "@/components/security-audit-redesign/SABestFit";
import SAPricing from "@/components/security-audit-redesign/SAPricing";
import SAProcess from "@/components/security-audit-redesign/SAProcess";
import SAFreeTools from "@/components/security-audit-redesign/SAFreeTools";
import RelatedServices from "@/components/services/RelatedServices";

const focusAreas = [
  { icon: Lock, title: "Role Enforcement", desc: "Admin, user, and custom role checks", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/f476a9e90_generated_image.png" },
  { icon: Database, title: "Entity Access Rules", desc: "RLS and data-level permissions", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/b60a3f291_generated_image.png" },
  { icon: Eye, title: "Public Data Exposure", desc: "Sensitive data visible to wrong users", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/f4d77348e_generated_image.png" },
  { icon: AlertTriangle, title: "Privilege Escalation", desc: "Users gaining unauthorized access", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/77a20a3d4_generated_image.png" },
  { icon: UserX, title: "Unsafe Writes", desc: "Unprotected create/update/delete operations", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/84b04c907_generated_image.png" },
  { icon: Shield, title: "Weak Ownership Rules", desc: "Records accessible across tenants", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/8740b1e64_generated_image.png" },
  { icon: Code, title: "Admin Exposure", desc: "Admin-only functions callable by users", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/21970d334_generated_image.png" },
  { icon: Server, title: "Insecure Functions", desc: "Backend functions without proper auth", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/bf8a4c764_generated_image.png" },
];

const faqItems = [
  { q: "Is this different from ER Service?", a: "Yes. ER Service is a general app audit covering bugs, UI, and code quality. Security Audit focuses specifically on auth, permissions, data exposure, and attack surface." },
  { q: "What security issues do you look for?", a: "RLS misconfigurations, missing auth checks, privilege escalation, public data exposure, unsafe writes, and insecure backend functions." },
  { q: "Do I need to provide login access?", a: "It helps for a deeper review, but we can work with screenshots and app URLs too." },
  { q: "Can I buy the audit now and fixes later?", a: "Yes. Start with the audit, then add the fix package anytime." },
  { q: "Will this help before launch?", a: "Absolutely. This is the best time to catch security issues — before real users are affected." },
];

export default function SecurityAuditPage() {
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

  const scrollToPricing = () =>
    document.getElementById('pricing')?.scrollIntoView({ behavior: "smooth" });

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

      <SAHero
        onPrimary={() => handleBuyNow("audit")}
        onSecondary={() => handleBuyNow("audit-fix")}
      />

      <SAFocusAreas items={focusAreas} />

      <SABestFit />

      <SAPricing onBuy={handleBuyNow} />

      <SAProcess />

      <ServiceFAQ items={faqItems} />

      <SAFreeTools />

      <RelatedServices
        heading="Going beyond a one-time audit"
        subheading="For apps with real users, security is ongoing — not a checkbox."
        items={[
          { label: "Continuous monitoring", title: "Sentinel Pro", desc: "Premium monitoring setup plus security hardening for serious apps.", href: "/services/sentinel-pro" },
          { label: "General review", title: "ER Service", desc: "Already secure? Get a full app review for bugs, UI, and architecture.", href: "/services/er-service" },
          { label: "Custom hardening", title: "Hire Me", desc: "Deeper rebuilds, refactors, and custom security work.", href: "/services/hire-me" },
        ]}
      />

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
    </div>
  );
}