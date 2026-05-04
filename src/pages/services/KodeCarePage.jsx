import React from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Clock, Zap, Code, Compass, Wrench, CheckCircle2 } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServicePricingCards from "@/components/services/ServicePricingCards";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import KodeCareAvailability from "@/components/kodecare/KodeCareAvailability";
import BuyNowModal from "@/components/services/BuyNowModal";
import { trackEvent } from "@/components/GoogleAnalytics";

const includesItems = [
  {
    icon: Code, title: "Development Support",
    items: ["New features", "Page updates", "UI improvements", "Bug fixes", "Technical troubleshooting", "Integrations"],
  },
  {
    icon: Zap, title: "Optimization",
    items: ["Conversion improvements", "UX refinements", "Performance tuning", "Funnel improvements", "Workflow cleanup"],
  },
  {
    icon: Compass, title: "Strategic Support",
    items: ["Feature planning", "Technical direction", "Priority guidance", "Execution planning"],
  },
  {
    icon: Wrench, title: "Ongoing Maintenance",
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
  const navigate = useNavigate();
  const queryClient = useQueryClient();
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

  const scrollToPricing = () => document.querySelector('.pricing-section')?.scrollIntoView({ behavior: "smooth" });
  const scrollToCall = () => document.getElementById("call-section")?.scrollIntoView({ behavior: "smooth" });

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

  const pricingCards = [
    {
      title: "KodeCare 10", subtitle: "10 hours per month", price: "$500", priceNote: "/month",
      features: ["10 dedicated hours", "Priority scheduling", "Ongoing support access", "Best for maintenance and small improvements"],
      ctaLabel: "Buy Now", onCTA: () => handleBuyNow("kodecare-10"),
    },
    {
      title: "KodeCare 20", subtitle: "20 hours per month", price: "$1,000", priceNote: "/month",
      features: ["20 dedicated hours", "Priority scheduling", "Better continuity", "Best for recurring support and active projects"],
      ctaLabel: "Buy Now", onCTA: () => handleBuyNow("kodecare-20"), featured: true, badge: "Most Popular",
    },
    {
      title: "KodeCare 40", subtitle: "40 hours per month", price: "$2,000", priceNote: "/month",
      features: ["40 dedicated hours", "Top priority access", "Deepest continuity", "Best for consistent execution and deeper support"],
      ctaLabel: "Buy Now", onCTA: () => handleBuyNow("kodecare-40"),
    },
  ];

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

      <ServiceHero
        badge="Monthly Support Retainer"
        badgeIcon={Heart}
        headline=""
        highlightedText="KodeCare"
        subheadline="Monthly support for development, fixes, and growth. Get ongoing help with updates, improvements, troubleshooting, and technical execution — without hiring a full in-house team."
        priceCallout="$50/hr · 10hr minimum/month · Priority scheduling"
        buttons={[
          { label: "View Pricing", onClick: scrollToPricing },
          { label: "Book a Call", onClick: scrollToCall },
        ]}
      />

      {/* Availability indicator */}
      <section className="pb-10 -mt-4">
        <div className="container mx-auto px-6 max-w-md">
          <KodeCareAvailability availableHours={availableHours} loading={loading} />
        </div>
      </section>

      <ServiceIncludes title="What's Included" items={includesItems} columns={4} />

      <ServiceBestFit title="Who KodeCare Is For" items={[
        "Businesses needing ongoing development support",
        "Founders maintaining and growing live apps",
        "Teams without a dedicated developer",
        "Apps requiring regular updates and improvements",
        "Projects needing consistent month-to-month progress",
        "Builders who want priority access and lower rates",
      ]} />

      <ServiceProcess
        title="How KodeCare Works"
        steps={[
          { title: "Choose your monthly level", desc: "Pick the retainer that matches your ongoing support needs." },
          { title: "Submit requests as needed", desc: "Send tasks, priorities, fixes, or improvements as they come up." },
          { title: "Work gets scheduled and completed", desc: "Requests are handled based on urgency, complexity, and your monthly hours." },
          { title: "Keep moving each month", desc: "Consistent progress instead of reactive one-off work." },
        ]}
      />

      <div className="pricing-section">
        <ServicePricingCards cards={pricingCards} />
      </div>

      {/* Pricing notes */}
      <section className="pb-16 -mt-8">
        <div className="container mx-auto px-6 max-w-3xl space-y-3 text-center">
          <p className="text-gray-300 text-sm">
            Standard hourly rate: <span className="text-white font-semibold">$75/hr</span> · KodeCare retainer rate: <span className="text-red-400 font-semibold">$50/hr</span>
          </p>
          <p className="text-gray-500 text-xs leading-relaxed max-w-xl mx-auto">
            KodeCare retainers reserve dedicated monthly capacity and are billed in advance. Unused hours expire at the end of the billing cycle and do not roll over.
          </p>
        </div>
      </section>

      <ServiceFAQ items={faqItems} />

      {/* Book a Call section */}
      <section className="py-16 bg-[#0d1117]" id="call-section">
        <div className="container mx-auto px-6 max-w-xl text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Book a KodeCare Call</h2>
          <p className="text-gray-300 text-sm mb-6">
            Let's talk through what you need, how much ongoing support makes sense, and which plan fits best.
          </p>
          <a href="mailto:will@kodeagency.us?subject=KodeCare%20Call%20Request">
            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-base font-semibold rounded-lg shadow-lg shadow-red-500/25 transition-colors">
              Schedule a Call
            </button>
          </a>
          <p className="text-gray-500 text-xs mt-4">
            Not sure which level fits? Let's talk through it.{" "}
            <a href="/book/onboarding" className="text-red-400 hover:text-red-300 font-medium">Or book an onboarding slot →</a>
          </p>
        </div>
      </section>

      <ServiceCTA
        headline="Need consistent support each month?"
        subheadline="KodeCare gives you reliable monthly support for development, fixes, optimization, and ongoing growth."
        buttons={[
          { label: "View Pricing", onClick: scrollToPricing },
          { label: "Book a Call", onClick: scrollToCall },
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