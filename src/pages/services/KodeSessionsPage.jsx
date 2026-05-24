import React from "react";
import { useNavigate } from "react-router-dom";
import { Bug, Wrench, Sparkles, Monitor, Code, Zap, Shield, Users } from "lucide-react";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import BuyNowModal from "@/components/services/BuyNowModal";
import { trackEvent } from "@/components/GoogleAnalytics";

import KSHero from "@/components/kode-sessions-redesign/KSHero";
import KSWhatHappens from "@/components/kode-sessions-redesign/KSWhatHappens";
import KSPricing from "@/components/kode-sessions-redesign/KSPricing";
import KSKodeCareCard from "@/components/kode-sessions-redesign/KSKodeCareCard";
import KSBestFit from "@/components/kode-sessions-redesign/KSBestFit";
import KSProcess from "@/components/kode-sessions-redesign/KSProcess";
import RelatedServices from "@/components/services/RelatedServices";

const sessionIncludes = [
  { icon: Bug, title: "Live Debugging", desc: "Fix bugs together in real time", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/b3f8e8709_generated_image.png" },
  { icon: Wrench, title: "App Foundation", desc: "Plan architecture and structure", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/c4deff320_generated_image.png" },
  { icon: Sparkles, title: "Prompt Improvement", desc: "Refine your AI prompts", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/957b9ad37_generated_image.png" },
  { icon: Monitor, title: "UI Cleanup", desc: "Fix layout and design issues", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/aef2f2828_generated_image.png" },
  { icon: Code, title: "Architecture", desc: "Plan scalable patterns", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/d4b8884cc_generated_image.png" },
  { icon: Zap, title: "Feature Build", desc: "Build features live together", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/f9cbcb5f4_generated_image.png" },
  { icon: Shield, title: "Security Review", desc: "Spot vulnerabilities live", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/5b479eafc_generated_image.png" },
  { icon: Users, title: "Screen-share Teaching", desc: "Learn while we build", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/0feedb2bf_generated_image.png" },
];

const faqItems = [
  { q: "What can we cover in one hour?", a: "A lot. Bug fixes, architecture questions, prompt improvement, UI cleanup, or feature builds. Most people are surprised how much we get done." },
  { q: "Do I need to prepare anything?", a: "Just have your app URL ready, know your top goals, and be ready to screen share." },
  { q: "Can you work on a live app?", a: "Yes. We can work directly on your deployed app or development environment." },
  { q: "Do I need to share my screen?", a: "Yes, screen sharing is how we work together effectively in these sessions." },
  { q: "Are sessions recorded?", a: "No. Sessions are private and not recorded unless you request it." },
  { q: "How does KodeCare work?", a: "You apply, we confirm fit, then you get 10+ hours per month at the discounted rate with priority scheduling and dedicated weekly time slots." },
];

export default function KodeSessionsPage() {
  const navigate = useNavigate();
  const [buyNow, setBuyNow] = React.useState(null);

  React.useEffect(() => {
    try {
      trackEvent('view_item', {
        currency: 'USD',
        items: [{
          item_name: 'Kode Sessions',
          item_category: 'service',
          item_id: 'kode-sessions',
        }],
      });
    } catch (_e) { /* non-blocking */ }
  }, []);

  const handleBuyNow = (pkg) => {
    const prices = { "1hr": 75, "2hr": 150 };
    const titles = { "1hr": "1 Hour Kode Session", "2hr": "2 Hour Kode Session" };
    setBuyNow({
      service: "kode-session",
      packageType: pkg,
      title: titles[pkg],
      price: prices[pkg],
    });
  };

  const scrollToPricing = () =>
    document.getElementById('pricing')?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="KodeSessions" title="Kode Sessions — Live 1-on-1 with Will Kode" />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Kode Sessions",
        "description": "Live 1-on-1 screen-share sessions with Will Kode for building, debugging, and improving your Base44 app.",
        "provider": { "@id": "https://kodebase.us/#organization" },
        "serviceType": "Software Development Consulting",
        "areaServed": "Worldwide",
        "url": "https://kodebase.us/services/kode-sessions",
        "offers": [
          { "@type": "Offer", "name": "1 Hour Kode Session", "price": "75", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://kodebase.us/services/kode-sessions" },
          { "@type": "Offer", "name": "2 Hour Kode Session", "price": "150", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://kodebase.us/services/kode-sessions" }
        ]
      }} />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://kodebase.us/services" },
          { "@type": "ListItem", "position": 3, "name": "Kode Sessions", "item": "https://kodebase.us/services/kode-sessions" }
        ]
      }} />

      <KSHero
        onPrimary={scrollToPricing}
        onSecondary={() => navigate("/services/kodecare")}
      />

      <KSWhatHappens items={sessionIncludes} />

      <KSPricing onBuy={handleBuyNow} />

      <KSKodeCareCard />

      <KSBestFit />

      <KSProcess />

      <ServiceFAQ items={faqItems} />

      <RelatedServices
        heading="Want more than an hour?"
        subheading="Scale up to ongoing support or hand off the whole project."
        items={[
          { label: "Full project", title: "Hire Me", desc: "Custom builds, advanced fixes, and scoped development.", href: "/services/hire-me" },
          { label: "Monthly retainer", title: "KodeCare", desc: "Recurring hours every month with priority scheduling.", href: "/services/kodecare" },
          { label: "About", title: "Meet Will Kode", desc: "Certified Base44 Expert, OG Partner, and trusted moderator.", href: "/About" },
        ]}
      />

      <ServiceCTA
        headline="Book your session and get unstuck faster."
        buttons={[
          { label: "Book 1 Hour", onClick: () => handleBuyNow("1hr") },
          { label: "Book 2 Hours", onClick: () => handleBuyNow("2hr") },
        ]}
      />

      <BuyNowModal
        open={!!buyNow}
        onClose={() => setBuyNow(null)}
        service={buyNow?.service}
        packageType={buyNow?.packageType}
        title={buyNow?.title}
        price={buyNow?.price}
        notesLabel="What do you want to work on in the session? (optional)"
      />
    </div>
  );
}