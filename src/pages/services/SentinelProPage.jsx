import React from "react";
import { Shield, Eye, Lock, Monitor, Bell, Wrench, FileText } from "lucide-react";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import BuyNowModal from "@/components/services/BuyNowModal";
import { trackEvent } from "@/components/GoogleAnalytics";

import SPHero from "@/components/sentinel-pro-redesign/SPHero";
import SPIncludes from "@/components/sentinel-pro-redesign/SPIncludes";
import SPBestFit from "@/components/sentinel-pro-redesign/SPBestFit";
import SPPricing from "@/components/sentinel-pro-redesign/SPPricing";
import SPProcess from "@/components/sentinel-pro-redesign/SPProcess";

const includes = [
  { icon: Shield, title: "Sentinel Setup Guidance", desc: "Complete agent configuration tailored to your app", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/5bef7da5b_generated_image.png" },
  { icon: Monitor, title: "Monitored Entity Review", desc: "Identify and configure protected entities", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/545609830_generated_image.png" },
  { icon: Wrench, title: "Safe Pattern Planning", desc: "Define allowlists and ignore rules", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/39d834dea_generated_image.png" },
  { icon: Bell, title: "Alert Routing Setup", desc: "Email alerts for high-severity events", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/44998d1c6_generated_image.png" },
  { icon: Eye, title: "Security Audit", desc: "Full security review of your app", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/e3660fc80_generated_image.png" },
  { icon: Lock, title: "Hardening Recommendations", desc: "Actionable steps to strengthen your app", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/c62c7e0d2_generated_image.png" },
  { icon: FileText, title: "Implementation Strategy", desc: "Step-by-step plan to deploy and maintain", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/9d5c7cf18_generated_image.png" },
];

const faqItems = [
  { q: "Is Sentinel Pro only for Base44?", a: "Currently yes. Sentinel is built for Base44 apps specifically." },
  { q: "Do I need Sentinel already installed?", a: "No. The entire setup is done for you as part of this package." },
  { q: "What happens after I order?", a: "You'll immediately be able to schedule a 30-minute onboarding call. Will kicks off setup right after that call." },
  { q: "Is this a one-time setup or ongoing?", a: "It's a one-time setup. Once configured, Sentinel monitors automatically. You can add Kode Sessions for ongoing support." },
  { q: "Can this include a live session?", a: "The setup includes direct guidance. For ongoing live sessions, you can add Kode Sessions separately." },
];

export default function SentinelProPage() {
  const [buyNowOpen, setBuyNowOpen] = React.useState(false);

  React.useEffect(() => {
    try {
      trackEvent('view_item', {
        currency: 'USD',
        value: 250,
        items: [{
          item_name: 'Sentinel Pro Setup',
          item_category: 'service',
          item_id: 'sentinel-pro',
          price: 250,
        }],
      });
    } catch (_e) { /* non-blocking */ }
  }, []);

  const scrollToPricing = () =>
    document.getElementById('pricing')?.scrollIntoView({ behavior: "smooth" });

  const scrollToIncludes = () =>
    document.getElementById('includes')?.scrollIntoView({ behavior: "smooth" });

  const handleBuyNow = () => setBuyNowOpen(true);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="SentinelPro" title="Sentinel Pro — Custom Setup + Security Hardening" />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Sentinel Pro Setup",
        "description": "Custom Sentinel agent setup, console configuration, and full security hardening for serious Base44 apps.",
        "provider": { "@id": "https://kodebase.us/#organization" },
        "serviceType": "Application Security Setup",
        "areaServed": "Worldwide",
        "url": "https://kodebase.us/services/sentinel-pro",
        "offers": [
          { "@type": "Offer", "name": "Sentinel Pro Package", "price": "250", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://kodebase.us/services/sentinel-pro" }
        ]
      }} />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://kodebase.us/services" },
          { "@type": "ListItem", "position": 3, "name": "Sentinel Pro", "item": "https://kodebase.us/services/sentinel-pro" }
        ]
      }} />

      <SPHero
        onPrimary={scrollToPricing}
        onSecondary={scrollToIncludes}
      />

      <SPIncludes items={includes} />

      <SPBestFit />

      <SPPricing onBuy={handleBuyNow} />

      <SPProcess />

      <ServiceFAQ items={faqItems} />

      <ServiceCTA
        headline="Ready to protect your app?"
        buttons={[
          { label: "Order Sentinel Pro", onClick: scrollToPricing },
          { label: "Have questions? Book a call", onClick: () => window.location.href = "/services/kode-sessions" },
        ]}
      />

      <BuyNowModal
        open={buyNowOpen}
        onClose={() => setBuyNowOpen(false)}
        service="sentinel-pro"
        packageType="setup"
        title="Sentinel Pro Setup"
        price={250}
        notesLabel="App URL and any current security concerns (optional)"
      />
    </div>
  );
}