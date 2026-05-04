import React from "react";
import { useNavigate } from "react-router-dom";
import { Search, TrendingUp, FileSearch, Link as LinkIcon, Tag, Image, Globe, Smartphone, ArrowRight, Award, Server } from "lucide-react";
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

const focusAreas = [
  { icon: Tag, title: "Title Tags & Meta", desc: "Unique, keyword-rich titles and descriptions across every page" },
  { icon: FileSearch, title: "On-Page SEO", desc: "Headings, content structure, keyword targeting, internal linking" },
  { icon: LinkIcon, title: "Canonical & Indexing", desc: "Canonical tags, noindex rules, sitemap, robots.txt" },
  { icon: Globe, title: "Open Graph & Social", desc: "OG tags, Twitter cards, social share previews" },
  { icon: TrendingUp, title: "Technical SEO", desc: "Page speed, Core Web Vitals, crawlability, structured data" },
  { icon: Smartphone, title: "Mobile SEO", desc: "Mobile-friendly checks, responsive issues, mobile-first indexing" },
  { icon: Image, title: "Image SEO", desc: "Alt text, file names, lazy loading, image dimensions" },
  { icon: Search, title: "Search Console Ready", desc: "Sitemap submission and indexing recommendations" },
];

export default function SEOAuditPage() {
  const navigate = useNavigate();
  const [buyNow, setBuyNow] = React.useState(null);

  React.useEffect(() => {
    try {
      trackEvent('view_item', {
        currency: 'USD',
        items: [{
          item_name: 'SEO Audit + Fix',
          item_category: 'service',
          item_id: 'seo-audit',
        }],
      });
    } catch (_e) { /* non-blocking */ }
  }, []);

  const scrollToPricing = () => document.querySelector('.pricing-section')?.scrollIntoView({ behavior: "smooth" });

  const handleBuyNow = (packageType) => {
    const titleMap = {
      "audit": "SEO Audit",
      "audit-fix": "SEO Audit + Fix",
      "ssr-setup": "Server Side Rendering Setup",
    };
    const priceMap = {
      "audit": 50,
      "audit-fix": 125,
      "ssr-setup": 150,
    };
    setBuyNow({
      service: "seo-audit",
      packageType,
      title: titleMap[packageType] || "SEO Audit",
      price: priceMap[packageType] || 50,
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="SEOAudit" title="SEO Audit + Fix — Find and Fix SEO Issues" />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "SEO Audit + Fix",
        "description": "Full SEO audit of your website with a detailed report and ready-to-use fix prompts. Optional add-on: I implement the fixes for you.",
        "provider": { "@id": "https://kodebase.us/#organization" },
        "serviceType": "SEO Audit and Optimization",
        "areaServed": "Worldwide",
        "url": "https://kodebase.us/services/seo-audit",
        "offers": [
          { "@type": "Offer", "name": "SEO Audit", "price": "50", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://kodebase.us/services/seo-audit" },
          { "@type": "Offer", "name": "SEO Audit + Fix", "price": "125", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://kodebase.us/services/seo-audit" },
          { "@type": "Offer", "name": "Server Side Rendering Setup", "price": "150", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://kodebase.us/services/seo-audit" }
        ]
      }} />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://kodebase.us/services" },
          { "@type": "ListItem", "position": 3, "name": "SEO Audit + Fix", "item": "https://kodebase.us/services/seo-audit" }
        ]
      }} />

      <ServiceHero
        badge="10+ Years SEO Experience"
        badgeIcon={Award}
        headline="SEO Audit + Fix for"
        highlightedText="Real Search Growth"
        subheadline="A full SEO audit of your website with a detailed report and ready-to-use fix prompts you can apply yourself — or have me fix everything for you. Backed by 10 years of SEO experience working with local businesses up to international brands."
        priceCallout="SEO Audit — $50  |  SEO Audit + Fix — $125"
        buttons={[
          { label: "Start SEO Audit", onClick: () => handleBuyNow("audit") },
          { label: "Get Audit + Fix", onClick: () => handleBuyNow("audit-fix") },
        ]}
      />

      <ServiceIncludes title="What This Service Covers" items={focusAreas} />

      <ServiceBestFit items={[
        "Local businesses wanting more search traffic",
        "SaaS and e-commerce sites losing rankings",
        "New websites that were never optimized",
        "Vibe-coded apps that ship without proper SEO",
        "Anyone confused about what's hurting their rankings",
      ]} />

      <div className="pricing-section">
        <ServicePricingCards cards={[
          {
            icon: FileSearch, title: "SEO Audit", subtitle: "Report + fix prompts", price: "$50", priceNote: "one-time",
            features: [
              "Full site SEO audit",
              "Title, meta, and heading review",
              "On-page & technical SEO check",
              "Mobile + Core Web Vitals review",
              "Prioritized issue list",
              "Ready-to-paste fix prompts",
            ],
            ctaLabel: "Buy Now", onCTA: () => handleBuyNow("audit"),
          },
          {
            icon: TrendingUp, title: "SEO Audit + Fix", subtitle: "Audit + I fix it for you", price: "$125", priceNote: "one-time",
            features: [
              "Everything in SEO Audit",
              "All identified issues fixed",
              "Meta, headings, and structure cleaned up",
              "Sitemap & indexing handled",
              "Verified after the fix pass",
            ],
            ctaLabel: "Buy Now", onCTA: () => handleBuyNow("audit-fix"), featured: true, badge: "Recommended",
          },
          {
            icon: Server, title: "Server Side Rendering Setup", subtitle: "Make your app crawlable by Google", price: "$150", priceNote: "one-time",
            features: [
              "SSR configured for your app",
              "Pages rendered server-side for crawlers",
              "Meta + OG tags rendered in HTML",
              "Faster first paint for SEO",
              "Verified with crawler tests",
            ],
            ctaLabel: "Buy Now", onCTA: () => handleBuyNow("ssr-setup"),
          },
        ]} />
      </div>

      <ServiceProcess steps={[
        { title: "Choose your package", desc: "SEO Audit ($50) or SEO Audit + Fix ($125)." },
        { title: "Send your site details", desc: "Share your URL, target keywords, and any specific concerns." },
        { title: "Pay", desc: "Secure checkout via the cart." },
        { title: "Audit begins", desc: "I review your site against 10 years of SEO best practices." },
        { title: "Receive findings", desc: "Detailed report with prioritized issues and fix prompts." },
        { title: "Optional fix pass", desc: "If you bought Audit + Fix, I implement the changes." },
      ]} />

      <ServiceFAQ items={[
        { q: "What kinds of sites do you audit?", a: "Anything indexable — Base44 apps, marketing sites, local business sites, SaaS, e-commerce, blogs, and more. If Google can crawl it, I can audit it." },
        { q: "What's the difference between Audit and Audit + Fix?", a: "The $50 Audit gives you a full report plus copy-paste prompts you (or your AI tool) can use to apply the fixes yourself. The $125 Audit + Fix means I do the work for you after the audit." },
        { q: "Do you guarantee rankings?", a: "No legitimate SEO does. What I guarantee is that your site will follow proven on-page, technical, and structural SEO best practices that search engines reward." },
        { q: "How long does the audit take?", a: "Most audits are delivered within 48–72 hours. Audit + Fix usually adds another 2–5 business days depending on site size." },
        { q: "Do I need access to my site for the fix package?", a: "Yes. For the $125 fix add-on I'll need editor or admin access to whatever platform your site is built on." },
        { q: "Can I upgrade from Audit to Audit + Fix later?", a: "Yes. Buy the audit first, and if you want me to handle the fixes after, you can add the upgrade anytime." },
        { q: "What's your background?", a: "10 years working in SEO across local businesses, SaaS startups, and international brands — plus 30+ years building websites and apps." },
      ]} />

      <ServiceCTA
        headline="Stop guessing what's hurting your rankings."
        buttons={[
          { label: "Start SEO Audit", onClick: scrollToPricing },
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
        notesLabel="Your website URL and target keywords (optional)"
      />

      {/* Free SEO prompt cross-link */}
      <section className="pb-20 -mt-4">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 text-center">
            <p className="text-gray-300 text-sm mb-3">
              Building a Base44 app? Try the free SEO setup prompt first.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href="/prompts/base44-seo-setup-react-helmet-async" className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-semibold text-sm">
                Get the free SEO setup prompt <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}