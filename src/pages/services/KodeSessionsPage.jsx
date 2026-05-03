import React from "react";
import { useNavigate } from "react-router-dom";
import { Video, Clock, Calendar, Zap, Code, Bug, Wrench, Shield, Monitor, Sparkles, Users, Star, Heart, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServicePricingCards from "@/components/services/ServicePricingCards";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

const sessionIncludes = [
  { icon: Bug, title: "Live Debugging", desc: "Fix bugs together in real time" },
  { icon: Wrench, title: "App Foundation", desc: "Plan architecture and structure" },
  { icon: Sparkles, title: "Prompt Improvement", desc: "Refine your AI prompts" },
  { icon: Monitor, title: "UI Cleanup", desc: "Fix layout and design issues" },
  { icon: Code, title: "Architecture", desc: "Plan scalable patterns" },
  { icon: Zap, title: "Feature Build", desc: "Build features live together" },
  { icon: Shield, title: "Security Review", desc: "Spot vulnerabilities live" },
  { icon: Users, title: "Screen-share Teaching", desc: "Learn while we build" },
];

export default function KodeSessionsPage() {
  const navigate = useNavigate();

  const handleAddToCart = (pkg) => {
    const prices = { "1hr": 75, "2hr": 150 };
    const titles = { "1hr": "1 Hour Kode Session", "2hr": "2 Hour Kode Session" };
    sessionStorage.setItem("serviceToOrder", JSON.stringify({
      service: "kode-session",
      package: pkg,
      title: titles[pkg],
      price: prices[pkg],
    }));
    navigate("/cart");
  };

  const scrollToPricing = () => document.querySelector('.pricing-section')?.scrollIntoView({ behavior: "smooth" });

  const sessionCards = [
    {
      icon: Clock, title: "1 Hour Session", subtitle: "Quick fixes and focused guidance", price: "$75", priceNote: "one-time",
      features: ["60 minutes live", "Screen share + live coding", "Bug triage or focused build", "Follow-up notes"],
      ctaLabel: "Add to Cart", onCTA: () => handleAddToCart("1hr"),
    },
    {
      icon: Video, title: "2 Hour Session", subtitle: "Deeper building and debugging", price: "$150", priceNote: "one-time",
      features: ["120 minutes live", "Feature builds + debugging", "Workflow setup", "Priority follow-up"],
      ctaLabel: "Add to Cart", onCTA: () => handleAddToCart("2hr"), featured: true, badge: "Most Popular",
    },
  ];
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#0a0e17] dark:text-white">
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

      <ServiceHero
        badge="Live 1-on-1 Sessions"
        badgeIcon={Video}
        headline="Kode Sessions with"
        highlightedText="Will Kode"
        subheadline="Live screen-share sessions where I build, code, debug, patch, and fix your app — hands-on, in real time."
        priceCallout="$75/hr · KodeCare: $50/hr (10hr minimum)"
        buttons={[
          { label: "View Pricing", onClick: scrollToPricing },
          { label: "Apply for KodeCare", onClick: () => navigate("/services/kodecare") },
        ]}
      />

      <section className="py-20 border-t border-slate-200 dark:border-white/5 bg-white dark:bg-transparent">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-center mb-4">
            <span className="text-slate-900 dark:text-white">What Happens in a </span>
            <span className="text-red-600 dark:text-red-500">Kode Session</span>
          </h2>
          <p className="text-slate-700 dark:text-gray-400 text-center max-w-2xl mx-auto mb-12">
            Each session focuses on your highest-impact needs. We scope the work together at the start.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {sessionIncludes.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-white dark:bg-[#0f1524] border border-slate-200 dark:border-white/5 rounded-xl p-5 hover:border-red-500/40 transition-colors shadow-sm dark:shadow-none">
                  <Icon className="w-6 h-6 text-red-700 dark:text-red-400 mb-3" />
                  <h3 className="text-slate-900 dark:text-white font-bold text-sm mb-2">{item.title}</h3>
                  <p className="text-slate-700 dark:text-gray-400 text-xs leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="pricing-section">
        <ServicePricingCards cards={sessionCards} />
      </div>

      {/* KodeCare Feature Card */}
      <section className="pb-16 -mt-8 bg-white dark:bg-transparent">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="relative rounded-2xl p-8 md:p-10 bg-gradient-to-br from-red-50 to-orange-50 border border-red-500/30 dark:from-red-600/10 dark:to-orange-600/5 dark:border-red-500/20">
              <div className="flex flex-col md:flex-row md:items-center gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
                      <Heart className="w-5 h-5 text-red-700 dark:text-red-400" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">KodeCare</h3>
                    <span className="bg-red-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wide">Save 33%</span>
                  </div>
                  <p className="text-slate-700 dark:text-gray-300 mb-4">Ongoing monthly support for active builders. Get dedicated weekly time slots, priority scheduling, and continuous project guidance — all at a reduced hourly rate.</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700 dark:text-gray-400">
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-green-600 dark:text-green-400" /> $50/hr (vs $75)</span>
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-green-600 dark:text-green-400" /> 10hr minimum/month</span>
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-green-600 dark:text-green-400" /> Priority scheduling</span>
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-green-600 dark:text-green-400" /> Dedicated weekly slots</span>
                  </div>
                </div>
                <div className="flex flex-col items-center md:items-end gap-2 shrink-0">
                  <div className="text-4xl font-bold text-slate-900 dark:text-white">$50<span className="text-lg font-normal text-slate-600 dark:text-gray-400">/hr</span></div>
                  <p className="text-xs text-slate-600 dark:text-gray-500">10hr minimum/month</p>
                  <a href="/services/kodecare">
                    <Button className="mt-2 bg-slate-100 border border-slate-300 text-slate-900 hover:bg-slate-200 dark:bg-white/10 dark:border-white/20 dark:text-white dark:hover:bg-white/20 px-8 py-5 text-base font-semibold">
                      Learn More
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceBestFit items={[
        "Founders building MVPs",
        "Base44 builders",
        "Users stuck in bug loops",
        "Users needing app structure help",
        "Users wanting live learning",
        "Users needing direct feedback",
      ]} />

      <ServiceProcess
        steps={[
          { title: "Choose your session type", desc: "Pick 1 hour, 2 hours, or KodeCare." },
          { title: "Complete the intake form", desc: "Share your project details and goals." },
          { title: "Select an available time", desc: "You'll receive scheduling options by email." },
          { title: "Pay for the session", desc: "Payment link is sent with scheduling." },
          { title: "Receive confirmation", desc: "Get a confirmation email with meeting link." },
          { title: "Join the call", desc: "Show up, share your screen, and let's build." },
        ]}
      />

      {/* Post-payment note */}
      <section className="pb-12 -mt-4 bg-white dark:bg-transparent">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="bg-blue-50 border border-blue-500/30 dark:bg-blue-500/10 dark:border-blue-500/20 rounded-xl px-6 py-4 text-center">
            <p className="text-blue-800 dark:text-blue-300 text-sm">After payment, you'll complete your details and we'll schedule your session.</p>
          </div>
        </div>
      </section>

      <ServiceFAQ items={[
        { q: "What can we cover in one hour?", a: "A lot. Bug fixes, architecture questions, prompt improvement, UI cleanup, or feature builds. Most people are surprised how much we get done." },
        { q: "Do I need to prepare anything?", a: "Just have your app URL ready, know your top goals, and be ready to screen share." },
        { q: "Can you work on a live app?", a: "Yes. We can work directly on your deployed app or development environment." },
        { q: "Do I need to share my screen?", a: "Yes, screen sharing is how we work together effectively in these sessions." },
        { q: "Are sessions recorded?", a: "No. Sessions are private and not recorded unless you request it." },
        { q: "How does KodeCare work?", a: "You apply, we confirm fit, then you get 10+ hours per month at the discounted rate with priority scheduling and dedicated weekly time slots." },
      ]} />

      <ServiceCTA
        headline="Book your session and get unstuck faster."
        buttons={[
          { label: "Book 1 Hour", onClick: () => handleAddToCart("1hr") },
          { label: "Book 2 Hours", onClick: () => handleAddToCart("2hr") },
        ]}
      />
    </div>
  );
}