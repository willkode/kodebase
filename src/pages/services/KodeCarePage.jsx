import React from "react";
import { Heart, Zap, Code, Compass, Wrench } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import KodeCareAvailability from "@/components/kodecare/KodeCareAvailability";
import BuyNowModal from "@/components/services/BuyNowModal";
import { trackEvent } from "@/components/GoogleAnalytics";

import KCHero from "@/components/kodecare-redesign/KCHero";
import KCIncludes from "@/components/kodecare-redesign/KCIncludes";
import KCBestFit from "@/components/kodecare-redesign/KCBestFit";
import KCPricing from "@/components/kodecare-redesign/KCPricing";
import KCProcess from "@/components/kodecare-redesign/KCProcess";
import KCBookCall from "@/components/kodecare-redesign/KCBookCall";

const includesItems = [
  {
    icon: Code, title: "Development Support",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/5ab323138_generated_image.png",
    items: ["New features", "Page updates", "UI improvements", "Bug fixes", "Technical troubleshooting", "Integrations"],
  },
  {
    icon: Zap, title: "Optimization",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/ba4b5f7d2_generated_image.png",
    items: ["Conversion improvements", "UX refinements", "Performance tuning", "Funnel improvements", "Workflow cleanup"],
  },
  {
    icon: Compass, title: "Strategic Support",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/d10fa1b1f_generated_image.png",
    items: ["Feature planning", "Technical direction", "Priority guidance", "Execution planning"],
  },
  {
    icon: Wrench, title: "Ongoing Maintenance",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/44ed18eb1_generated_image.png",
    items: ["Content updates", "Design revisions", "Recurring technical tasks", "Quality checks"],
  },
];

const faqItems = [
  { q: "What can I use my monthly hours for?", a: "Development, bug fixes, updates, design improvements, troubleshooting, optimization, audits, planning, and ongoing support work." },
  { q: "Is there a minimum?", a: "Yes. KodeCare starts at 10 hours per month." },
  { q: "Do unused hours roll over?", a: "No. Your retainer reserves dedicated time each month, and unused hours expire at the end of the billing period." },
  { q: "Is KodeCare better than one-off sessions?", a: "If you need ongoing help, yes. Lower hourly rate, better continuity, priority scheduling, and more efficient month-to-month progress." },
  { q: "Can larger projects be handled?", a: "Yes. Larger projects can be split across months or scoped separately if needed." },
  { q: "Is KodeCare only for development?", a: "No. It covers troubleshooting, optimization, strategy, planning, updates, and ongoing improvement work." },
  { q: "What happens if I need more hours?", a: "Additional work can be scoped separately or added based on availability." },
  { q: "Is KodeCare month-to-month?", a: "Yes, unless a custom agreement is arranged." },
];

export default function KodeCarePage() {
  const [buyNow, setBuyNow] = React.useState(null);

  React.useEffect(() => {
    try {
      trackEvent('view_item', {
        currency: 'USD',
        items: [{
          item_name: 'KodeCare',
          item_category: 'service',
          item_id: 'kodecare',
        }],
      });
    } catch (_e) { /* non-blocking */ }
  }, []);

  const scrollToPricing = () =>
    document.getElementById('pricing')?.scrollIntoView({ behavior: "smooth" });
  const scrollToCall = () =>
    document.getElementById("call-section")?.scrollIntoView({ behavior: "smooth" });

  const handleBuyNow = (plan) => {
    const prices = { "kodecare-10": 500, "kodecare-20": 1000, "kodecare-40": 2000 };
    const labels = { "kodecare-10": "KodeCare 10", "kodecare-20": "KodeCare 20", "kodecare-40": "KodeCare 40" };
    setBuyNow({
      service: "kodecare",
      packageType: plan,
      title: labels[plan],
      price: prices[plan],
    });
  };

  const { data: capacityList, isLoading: loadingCapacity } = useQuery({
    queryKey: ["kodecare-capacity"],
    queryFn: () => base44.entities.KodeCareCapacity.list("-created_date", 1),
    initialData: [],
  });

  const { data: orders, isLoading: loadingOrders } = useQuery({
    queryKey: ["kodecare-orders"],
    queryFn: () => base44.entities.KodeCareOrder.list(),
    initialData: [],
  });

  const totalHours = capacityList?.[0]?.total_hours || 0;
  const usedHours = orders
    .filter(o => o.status === "pending" || o.status === "active")
    .reduce((sum, o) => sum + (o.hours || 0), 0);
  const availableHours = Math.max(0, totalHours - usedHours);
  const loading = loadingCapacity || loadingOrders;

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO
        pageName="KodeCare"
        title="KodeCare | Monthly Development, Support, and Growth Retainers"
        description="Monthly retainer for ongoing development, fixes, optimization, strategy, and technical execution."
      />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "KodeCare — Monthly Support Retainer",
        "description": "Monthly retainer for ongoing development, fixes, optimization, strategy, and technical execution at a discounted rate.",
        "provider": { "@id": "https://kodebase.us/#organization" },
        "serviceType": "Monthly Development Retainer",
        "areaServed": "Worldwide",
        "url": "https://kodebase.us/services/kodecare",
        "offers": [
          { "@type": "Offer", "name": "KodeCare 10", "price": "500", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://kodebase.us/services/kodecare" },
          { "@type": "Offer", "name": "KodeCare 20", "price": "1000", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://kodebase.us/services/kodecare" },
          { "@type": "Offer", "name": "KodeCare 40", "price": "2000", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://kodebase.us/services/kodecare" }
        ]
      }} />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://kodebase.us/services" },
          { "@type": "ListItem", "position": 3, "name": "KodeCare", "item": "https://kodebase.us/services/kodecare" }
        ]
      }} />

      <KCHero
        onPrimary={scrollToPricing}
        onSecondary={scrollToCall}
      />

      {/* Availability indicator */}
      <section className="border-b border-gray-800/50">
        <div className="max-w-[1200px] mx-auto px-6 py-8">
          <div className="max-w-md mx-auto">
            <KodeCareAvailability availableHours={availableHours} loading={loading} />
          </div>
        </div>
      </section>

      <KCIncludes items={includesItems} />

      <KCBestFit />

      <KCPricing onBuy={handleBuyNow} />

      <KCProcess />

      <ServiceFAQ items={faqItems} />

      <KCBookCall />

      <ServiceCTA
        headline="Need consistent support each month?"
        subheadline="KodeCare gives you reliable monthly support for development, fixes, optimization, and ongoing growth."
        buttons={[
          { label: "View pricing", onClick: scrollToPricing },
          { label: "Book a call", onClick: scrollToCall },
        ]}
      />

      <BuyNowModal
        open={!!buyNow}
        onClose={() => setBuyNow(null)}
        service={buyNow?.service}
        packageType={buyNow?.packageType}
        title={buyNow?.title}
        price={buyNow?.price}
        notesLabel="Tell me about your app and what you'll need help with this month"
      />
    </div>
  );
}