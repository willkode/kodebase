import React from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Eye, Lock, Monitor, Bell, Wrench, Server, FileText } from "lucide-react";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServicePricingCards from "@/components/services/ServicePricingCards";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import BuyNowModal from "@/components/services/BuyNowModal";
import { trackEvent } from "@/components/GoogleAnalytics";

const includes = [
  { icon: Shield, title: "Sentinel Setup Guidance", desc: "Complete agent configuration tailored to your app" },
  { icon: Monitor, title: "Monitored Entity Review", desc: "Identify and configure protected entities" },
  { icon: Wrench, title: "Safe Pattern Planning", desc: "Define allowlists and ignore rules" },
  { icon: Bell, title: "Alert Routing Setup", desc: "Email alerts for high-severity events" },
  { icon: Eye, title: "Security Audit", desc: "Full security review of your app" },
  { icon: Lock, title: "Hardening Recommendations", desc: "Actionable steps to strengthen your app" },
  { icon: FileText, title: "Implementation Strategy", desc: "Step-by-step plan to deploy and maintain" },
];



export default function SentinelProPage() {
  const navigate = useNavigate();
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

  const scrollToPricing = () => document.querySelector('.pricing-section')?.scrollIntoView({ behavior: "smooth" });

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

      <ServiceHero
        badge="Premium Security Package"
        badgeIcon={Shield}
        headline="Sentinel Pro Setup +"
        highlightedText="Security Hardening"
        subheadline="Custom Sentinel setup, app review, and security guidance for builders who need serious protection."
        priceCallout="$250 one-time fee"
        buttons={[
          { label: "Order Sentinel Pro", onClick: scrollToPricing },
          { label: "See What's Included", onClick: () => document.querySelector('.includes-section')?.scrollIntoView({ behavior: "smooth" }) },
        ]}
      />

      <div className="includes-section">
        <ServiceIncludes title="What's Included" items={includes} columns={3} />
      </div>

      <ServiceBestFit items={[
        "Apps with real users",
        "Apps with admin systems",
        "Apps with customer data",
        "Builders scaling beyond MVP",
        "Founders wanting proactive security",
      ]} />

      <div className="pricing-section">
        <ServicePricingCards cards={[
          {
            icon: Shield, title: "Sentinel Pro Package", price: "$250", priceNote: "one-time fee",
            badge: "All-In-One", featured: true,
            features: [
              "Full security audit of your app",
              "Custom Sentinel agent setup",
              "Console app configured for you",
              "Protected entities defined",
              "Entity automations wired up",
              "Allowlists & ignore rules set",
              "Email alerts configured",
              "All security issues fixed",
            ],
             ctaLabel: "Buy Now", onCTA: handleBuyNow,
          },
        ]} />
      </div>

      <ServiceProcess steps={[
        { title: "Place your order", desc: "Fill out the order form with your app details and pay $250." },
        { title: "Schedule your onboarding call", desc: "Pick a 30-minute slot for a kickoff call with Will." },
        { title: "Kickoff call", desc: "Will reviews your app, confirms the setup plan, and answers questions." },
        { title: "Setup & hardening", desc: "Sentinel agent, console, automations, and security fixes are configured for you." },
        { title: "Go live", desc: "Your app is protected and monitoring starts automatically." },
      ]} />

      <ServiceFAQ items={[
        { q: "Is Sentinel Pro only for Base44?", a: "Currently yes. Sentinel is built for Base44 apps specifically." },
        { q: "Do I need Sentinel already installed?", a: "No. The entire setup is done for you as part of this package." },
        { q: "What happens after I order?", a: "You'll immediately be able to schedule a 30-minute onboarding call. Will kicks off setup right after that call." },
        { q: "Is this a one-time setup or ongoing?", a: "It's a one-time setup. Once configured, Sentinel monitors automatically. You can add Kode Sessions for ongoing support." },
        { q: "Can this include a live session?", a: "The setup includes direct guidance. For ongoing live sessions, you can add Kode Sessions separately." },
      ]} />

      <ServiceCTA
        headline="Ready to protect your app?"
        buttons={[
          { label: "Order Sentinel Pro", onClick: scrollToPricing },
          { label: "Have Questions? Book a Call", onClick: () => window.location.href = "/services/kode-sessions" },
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