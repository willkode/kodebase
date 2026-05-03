import React from "react";
import { useNavigate } from "react-router-dom";
import { Target, CheckCircle2, MessageSquare, Linkedin, Twitter, Globe } from "lucide-react";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import ServiceHero from "@/components/services/ServiceHero";
import ServicePricingCards from "@/components/services/ServicePricingCards";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

const pillars = [
  {
    icon: MessageSquare,
    title: "Reddit Strategy",
    desc: "Find the communities where your buyers already hang out. Learn to show up as a helpful expert first — not a marketer — and earn trust that converts.",
  },
  {
    icon: Linkedin,
    title: "LinkedIn Strategy",
    desc: "Prime your network with strategic commenting before posting. Build authority on your personal page and use your company page to amplify.",
  },
  {
    icon: Twitter,
    title: "X (Twitter) Strategy",
    desc: "Stay visible with sharp, consistent insights. Replies and short threads that build recognition without ever feeling like a pitch.",
  },
  {
    icon: Globe,
    title: "Cross-Platform System",
    desc: "A simple weekly cadence across all 3 platforms — so you can stay consistent without burning out or running out of ideas.",
  },
];

export default function GoToMarketPage() {
  const navigate = useNavigate();

  const handleAddToCart = (pkg) => {
    const prices = { "1hr": 100, "2hr": 200 };
    const titles = { "1hr": "1 Hour GTM Strategy Session", "2hr": "2 Hour GTM Strategy Session" };
    sessionStorage.setItem("serviceToOrder", JSON.stringify({
      service: "gtm-strategy",
      package: pkg,
      title: titles[pkg],
      price: prices[pkg],
    }));
    navigate("/cart");
  };

  const scrollToPricing = () => document.querySelector(".gtm-pricing-section")?.scrollIntoView({ behavior: "smooth" });

  const pricingCards = [
    {
      icon: Target,
      title: "1 Hour GTM Session",
      subtitle: "Focused strategy for one platform or one problem",
      price: "$100",
      priceNote: "one-time",
      features: [
        "60 minutes live with Will Kode",
        "Full review of your current marketing approach",
        "Tailored Reddit, LinkedIn, or X playbook",
        "Follow-up action list",
      ],
      ctaLabel: "Add to Cart",
      onCTA: () => handleAddToCart("1hr"),
    },
    {
      icon: Target,
      title: "2 Hour GTM Session",
      subtitle: "Full cross-platform strategy deep dive",
      price: "$200",
      priceNote: "one-time",
      features: [
        "120 minutes live with Will Kode",
        "Full Reddit + LinkedIn + X strategy",
        "Content angle development",
        "Weekly posting system built for your app",
        "Priority follow-up notes",
      ],
      ctaLabel: "Add to Cart",
      onCTA: () => handleAddToCart("2hr"),
      featured: true,
      badge: "Best Value",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#0a0e17] dark:text-white">
      <SEO
        pageName="GoToMarket"
        title="Go To Market Strategy — Build Your Audience Without Looking Spammy"
      />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Go To Market Strategy Sessions",
        "description": "Live strategy sessions where Will Kode walks you through a proven Reddit, LinkedIn, and X go-to-market system.",
        "provider": { "@id": "https://kodebase.us/#organization" },
        "serviceType": "Marketing Strategy Consulting",
        "areaServed": "Worldwide",
        "url": "https://kodebase.us/services/go-to-market",
        "offers": [
          { "@type": "Offer", "name": "1 Hour GTM Session", "price": "100", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://kodebase.us/services/go-to-market" },
          { "@type": "Offer", "name": "2 Hour GTM Session", "price": "200", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://kodebase.us/services/go-to-market" }
        ]
      }} />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://kodebase.us/services" },
          { "@type": "ListItem", "position": 3, "name": "Go To Market", "item": "https://kodebase.us/services/go-to-market" }
        ]
      }} />

      <ServiceHero
        badge="Go To Market Strategy Sessions"
        badgeIcon={Target}
        headline="Stop Promoting."
        highlightedText="Start Getting Found."
        subheadline="Live strategy sessions where Will Kode walks you through a proven Reddit, LinkedIn, and X system — built to earn trust, not just clicks."
        priceCallout="$100/hr · No fluff. No generic advice."
        buttons={[
          { label: "View Pricing", onClick: scrollToPricing },
          { label: "Learn the Strategy", onClick: () => document.querySelector(".gtm-strategy-section")?.scrollIntoView({ behavior: "smooth" }) },
        ]}
      />

      {/* Strategy Pillars */}
      <section className="gtm-strategy-section py-20 border-t border-slate-200 dark:border-white/5 bg-white dark:bg-transparent">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-center mb-4">
            <span className="text-slate-900 dark:text-white">The </span>
            <span className="text-red-600 dark:text-red-500">3-Platform Framework</span>
          </h2>
          <p className="text-slate-700 dark:text-gray-400 text-center max-w-2xl mx-auto mb-12">
            Most builders promote too early, on the wrong platform, in the wrong way. This system fixes that.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {pillars.map((item) => {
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

      {/* The Core Rule */}
      <section className="py-16 bg-slate-50 dark:bg-[#0d1117]">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="bg-gradient-to-br from-red-50 to-orange-50 border border-red-500/30 dark:from-red-600/10 dark:to-orange-600/5 dark:border-red-500/20 rounded-2xl p-8 md:p-10">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">The Core Rule Will Teaches</h2>
            <p className="text-slate-700 dark:text-gray-300 text-base leading-relaxed mb-6">
              Platforms reward people who fit the culture — not people who show up and yell "look at my app."
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Give value first, then earn attention",
                "Comment before you post",
                "Lead with lessons, not links",
                "Build familiarity, then trust, then clicks",
                "One strong idea repurposed multiple ways",
                "Consistency beats intensity every time",
              ].map((rule, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-gray-300 text-sm">{rule}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="gtm-pricing-section">
        <ServicePricingCards cards={pricingCards} />
      </div>

      <ServiceBestFit items={[
        "Builders who've launched but have zero traction",
        "Founders tired of posts that get no engagement",
        "Base44 builders ready to find real users",
        "Anyone who's been posting but feels invisible",
        "SaaS builders targeting B2B or developer audiences",
        "Creators who want a system, not random posting advice",
      ]} />

      <ServiceProcess
        steps={[
          { title: "Book your session", desc: "Choose 1 or 2 hours and add to cart." },
          { title: "Complete the intake form", desc: "Share your app, audience, and current marketing approach." },
          { title: "Receive scheduling options", desc: "Will sends available times by email." },
          { title: "Pay for the session", desc: "Payment link is included with scheduling." },
          { title: "Join the call", desc: "Come with your questions and current posting examples." },
          { title: "Walk away with a plan", desc: "A custom Reddit + LinkedIn + X system built for your specific app." },
        ]}
      />

      <ServiceFAQ items={[
        { q: "Do I need to be on all 3 platforms?", a: "No. We'll prioritize the platform that makes the most sense for your app and audience. Some apps do better on Reddit, others on LinkedIn. We'll figure that out together." },
        { q: "What should I bring to the session?", a: "Your app URL, a description of your target user, and examples of any posts you've already tried. The more context you bring, the more specific the advice." },
        { q: "Is this only for Base44 apps?", a: "No. The strategy works for any SaaS, tool, or app. Base44 builders will find it especially useful, but it applies broadly." },
        { q: "Will you help me write content?", a: "We'll work on content angles, frameworks, and examples together. You'll leave with a clear idea of what to post and how to frame it." },
        { q: "What if I've never posted on these platforms?", a: "That's actually ideal. We'll build your approach from the ground up with the right habits from the start." },
        { q: "How is this different from generic marketing advice?", a: "This is Will's personal system — tested and refined on his own platforms. It's specific, opinionated, and designed for builders, not big brands." },
      ]} />

      <ServiceCTA
        headline="Ready to stop being invisible?"
        subheadline="Book a session and leave with a real system built for your app."
        buttons={[
          { label: "Book 1 Hour — $100", onClick: () => handleAddToCart("1hr") },
          { label: "Book 2 Hours — $200", onClick: () => handleAddToCart("2hr") },
        ]}
      />
    </div>
  );
}