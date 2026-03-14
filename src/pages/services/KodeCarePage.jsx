import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Clock, Zap, Calendar, Code, Settings, Compass, Wrench, CheckCircle2 } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServicePricingCards from "@/components/services/ServicePricingCards";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import KodeCareWhatIs from "@/components/kodecare/KodeCareWhatIs";
import KodeCareWhoFor from "@/components/kodecare/KodeCareWhoFor";
import KodeCareComparison from "@/components/kodecare/KodeCareComparison";
import KodeCarePriority from "@/components/kodecare/KodeCarePriority";
import KodeCareCommonRequests from "@/components/kodecare/KodeCareCommonRequests";
import KodeCareAvailability from "@/components/kodecare/KodeCareAvailability";

const scrollToCall = () => document.getElementById("call-section")?.scrollIntoView({ behavior: "smooth" });

const planHoursMap = { "kodecare-10": 10, "kodecare-20": 20, "kodecare-40": 40 };

const includesItems = [
  {
    icon: Code, title: "Development Support",
    items: ["New features", "Page updates", "UI improvements", "Bug fixes", "Technical troubleshooting", "Integrations", "Site changes and enhancements"],
  },
  {
    icon: Zap, title: "Optimization",
    items: ["Conversion improvements", "UX refinements", "Performance improvements", "Funnel improvements", "Workflow cleanup", "Ongoing site and system tuning"],
  },
  {
    icon: Compass, title: "Strategic Support",
    items: ["Feature planning", "Technical direction", "Priority guidance", "Execution planning", "Review and improvement recommendations"],
  },
  {
    icon: Wrench, title: "Ongoing Maintenance",
    items: ["Content updates", "Small design revisions", "Recurring technical tasks", "Routine quality checks", "Cleanup and support work"],
  },
];

const getPricingCards = (handleAddToCart) => [
  {
    title: "KodeCare 10", subtitle: "10 hours per month", price: "$500", priceNote: "/month",
    features: ["10 dedicated hours", "Priority scheduling", "Ongoing support access", "Best for maintenance, fixes, and small improvements"],
    ctaLabel: "Order Now", onCTA: () => handleAddToCart("kodecare-10"),
  },
  {
    title: "KodeCare 20", subtitle: "20 hours per month", price: "$1,000", priceNote: "/month",
    features: ["20 dedicated hours", "Priority scheduling", "Better continuity", "Best for recurring support and active projects"],
    ctaLabel: "Order Now", onCTA: () => handleAddToCart("kodecare-20"), featured: true, badge: "Most Popular",
  },
  {
    title: "KodeCare 40", subtitle: "40 hours per month", price: "$2,000", priceNote: "/month",
    features: ["40 dedicated hours", "Top priority access", "Deepest continuity", "Best for consistent execution and deeper support"],
    ctaLabel: "Order Now", onCTA: () => handleAddToCart("kodecare-40"),
  },
];

// Form fields removed — using KodeCareOrderForm instead

const faqItems = [
  { q: "What can I use my monthly hours for?", a: "You can use your monthly hours for development, bug fixes, updates, design improvements, troubleshooting, optimization, audits, planning, and ongoing support work." },
  { q: "Is there a minimum?", a: "Yes. KodeCare starts at 10 hours per month." },
  { q: "Do unused hours roll over?", a: "No. KodeCare hours do not roll over. Your retainer reserves dedicated time in our schedule each month, and unused hours expire at the end of that billing period." },
  { q: "Why do hours not roll over?", a: "KodeCare is based on reserved monthly capacity. Your retainer secures dedicated time and availability during that month, which allows for priority support and consistent planning." },
  { q: "Is KodeCare better than booking one-off sessions?", a: "If you need ongoing help, yes. KodeCare gives you a lower hourly rate, better continuity, priority scheduling, and a more efficient way to keep work moving month to month." },
  { q: "Can larger projects be handled under KodeCare?", a: "Yes. Larger projects can be worked through using your monthly hours, split across multiple months, or scoped separately if needed." },
  { q: "Is KodeCare only for development?", a: "No. It can also cover troubleshooting, optimization, strategy, planning, updates, and ongoing improvement work." },
  { q: "How are requests handled?", a: "Requests are scheduled based on urgency, scope, and your available monthly retainer hours." },
  { q: "What happens if I need more than my monthly hours?", a: "Additional work can be scoped separately or added based on availability. This gives you flexibility when needs go beyond your standard monthly retainer." },
  { q: "Is KodeCare month-to-month?", a: "Yes, unless a custom agreement is arranged." },
];

export default function KodeCarePage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const scrollToPricing = () => document.querySelector('.pricing-section')?.scrollIntoView({ behavior: "smooth" });

  const handleAddToCart = (plan) => {
    const prices = { "kodecare-10": 500, "kodecare-20": 1000, "kodecare-40": 2000 };
    const labels = { "kodecare-10": "KodeCare 10", "kodecare-20": "KodeCare 20", "kodecare-40": "KodeCare 40" };
    const serviceData = {
      service: "kodecare",
      package: plan,
      title: labels[plan],
      price: prices[plan],
    };
    sessionStorage.setItem("serviceToOrder", JSON.stringify(serviceData));
    navigate("/cart");
  };

  // Load capacity
  const { data: capacityList, isLoading: loadingCapacity } = useQuery({
    queryKey: ["kodecare-capacity"],
    queryFn: () => base44.entities.KodeCareCapacity.list("-created_date", 1),
    initialData: [],
  });

  // Load active/pending orders to calculate used hours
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

  const handleOrderPlaced = () => {
    queryClient.invalidateQueries({ queryKey: ["kodecare-orders"] });
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO
        pageName="KodeCare"
        title="KodeCare | Monthly Development, Support, and Growth Retainers"
        description="KodeCare is a monthly retainer for businesses that need ongoing support for development, fixes, optimization, strategy, and technical execution."
      />

      <ServiceHero
        badge="Monthly Support Retainer"
        badgeIcon={Heart}
        headline="KodeCare"
        subheadline="Monthly support for development, fixes, and growth. Get ongoing support for updates, improvements, troubleshooting, strategy, and technical execution without hiring a full in-house team."
        buttons={[
          { label: "Place an Order", onClick: () => handleAddToCart("kodecare-20") },
          { label: "Book a Call", onClick: scrollToCall },
        ]}
      />

      {/* Hero support points */}
      <section className="pb-6 -mt-4">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-6 mb-6">
            {[
              "Priority monthly support",
              "Dedicated time reserved each month",
              "Development, optimization, and ongoing improvements",
            ].map((point, i) => (
              <div key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>
          <div className="max-w-md mx-auto">
            <KodeCareAvailability availableHours={availableHours} loading={loading} />
          </div>
        </div>
      </section>

      <KodeCareWhatIs />

      <KodeCareWhoFor />

      <ServiceIncludes title="What's Included" items={includesItems} columns={4} />

      {/* Support note */}
      <section className="pb-8 bg-[#0d1117]">
        <div className="container mx-auto px-6 max-w-3xl">
          <p className="text-center text-gray-400 text-sm italic">
            KodeCare is built for ongoing execution, not just advice. It is for businesses that need real work completed each month.
          </p>
        </div>
      </section>

      <ServiceProcess
        title="How KodeCare Works"
        steps={[
          { title: "Choose your monthly support level", desc: "Pick the retainer that matches the amount of ongoing support your business needs." },
          { title: "Submit requests as needed", desc: "Send over tasks, priorities, fixes, improvements, or support needs as they come up." },
          { title: "Work gets scheduled and completed", desc: "Requests are handled based on urgency, complexity, and the monthly hours reserved in your retainer." },
          { title: "Keep moving each month", desc: "Use KodeCare for consistent progress instead of reactive one-off work." },
        ]}
      />

      <div className="pricing-section">
        <ServicePricingCards cards={getPricingCards(handleAddToCart)} />
      </div>

      {/* Pricing notes */}
      <section className="pb-16 -mt-8">
        <div className="container mx-auto px-6 max-w-3xl space-y-3 text-center">
          <p className="text-gray-300 text-sm">
            Standard hourly rate: <span className="text-white font-semibold">$75/hr</span> · KodeCare retainer rate: <span className="text-red-400 font-semibold">$50/hr</span>
          </p>
          <p className="text-gray-500 text-xs leading-relaxed max-w-xl mx-auto">
            KodeCare retainers reserve dedicated monthly capacity and are billed in advance. Unused hours expire at the end of the billing cycle and do not roll over. Additional work beyond included hours may require separate approval, added time, or separate project scoping.
          </p>
        </div>
      </section>

      <KodeCareComparison />

      <KodeCarePriority />

      <KodeCareCommonRequests />

      <ServiceFAQ items={faqItems} />

      {/* Book a Call section */}
      <section className="py-16 bg-[#0d1117]" id="call-section">
        <div className="container mx-auto px-6 max-w-xl text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Book a KodeCare Call</h2>
          <p className="text-gray-300 text-sm mb-6">
            Let's talk through what you need, how much ongoing support makes sense, and which KodeCare plan fits best.
          </p>
          <a href="mailto:will@kodeagency.us?subject=KodeCare%20Call%20Request">
            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-base font-semibold rounded-lg shadow-lg shadow-red-500/25 transition-colors">
              Schedule a Call
            </button>
          </a>
          <p className="text-gray-500 text-xs mt-4">Not sure which retainer level fits your needs? Let's talk through it.</p>
        </div>
      </section>

      <ServiceCTA
        headline="Need consistent support each month?"
        subheadline="KodeCare gives you a simpler way to keep projects moving with reliable monthly support for development, fixes, optimization, and ongoing growth work."
        buttons={[
          { label: "Place an Order", onClick: scrollToPricing },
          { label: "Book a Call", onClick: scrollToCall },
        ]}
      />
    </div>
  );
}