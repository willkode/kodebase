import React from "react";
import { Search, TrendingUp, FileSearch, Link as LinkIcon, Tag, Image, Globe, Smartphone, Heading1, FileCheck2, Gauge, Database, Layers } from "lucide-react";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import BuyNowModal from "@/components/services/BuyNowModal";
import { trackEvent } from "@/components/GoogleAnalytics";

import SEOHero from "@/components/seo-audit-redesign/SEOHero";
import SEOFocusAreas from "@/components/seo-audit-redesign/SEOFocusAreas";
import SEOBestFit from "@/components/seo-audit-redesign/SEOBestFit";
import SEOPricing from "@/components/seo-audit-redesign/SEOPricing";
import SEOProcess from "@/components/seo-audit-redesign/SEOProcess";
import SEOFreeTools from "@/components/seo-audit-redesign/SEOFreeTools";

const focusAreas = [
  { icon: Tag, title: "Title Tags & Meta Descriptions", desc: "Unique titles, strong descriptions, route-specific metadata inside Base44", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/8b6ff4a70_generated_image.png" },
  { icon: Heading1, title: "Headings & Content Structure", desc: "Proper H1, clean H2/H3 hierarchy, thin content, keyword alignment", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/914db4764_generated_image.png" },
  { icon: LinkIcon, title: "Internal Linking", desc: "Nav, footer, contextual links, orphan pages, anchor text quality", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/87b82578d_generated_image.png" },
  { icon: FileCheck2, title: "Canonical & Duplicate Content", desc: "Canonical tags, www vs non-www, trailing slash, parameter duplicates", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/49d51a83b_generated_image.png" },
  { icon: Search, title: "Indexing & Crawlability", desc: "Robots.txt, sitemap.xml, noindex, Search Console readiness", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/5a8b34aad_generated_image.png" },
  { icon: Globe, title: "Open Graph & Social Previews", desc: "OG tags, Twitter cards, route-specific share previews", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/43d0cd2f3_generated_image.png" },
  { icon: FileSearch, title: "Technical SEO", desc: "Crawl errors, redirects, JS rendering, status codes, structured data", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/87b82578d_generated_image.png" },
  { icon: Gauge, title: "Core Web Vitals & Page Speed", desc: "LCP, INP, CLS, render-blocking assets, layout shift, mobile speed", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/49d51a83b_generated_image.png" },
  { icon: Smartphone, title: "Mobile SEO", desc: "Tap targets, readability, responsive layout, mobile-first structure", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/9fa9f53ee_generated_image.png" },
  { icon: Image, title: "Image SEO", desc: "Alt text, file names, dimensions, lazy loading, compression", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/03941e281_generated_image.png" },
  { icon: Database, title: "Structured Data", desc: "Organization, Service, Article, FAQ, Breadcrumb schemas in JSON-LD", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/914db4764_generated_image.png" },
  { icon: Layers, title: "Base44-Specific SEO", desc: "React Helmet Async, route metadata, client-render rendering, SSR/prerender needs", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/8b6ff4a70_generated_image.png" },
];

const faqItems = [
  { q: "What kinds of sites do you audit?", a: "Base44 apps, local business websites, SaaS apps, landing pages, service websites, marketplaces, and content-driven sites." },
  { q: "Is this only for Base44?", a: "The service is built around Base44, but I can audit other websites too. The Base44 version includes platform-specific fixes and prompts." },
  { q: "What is the difference between Audit and Audit + Fix?", a: "The Audit gives you the report and fix prompts. Audit + Fix includes the report, the prompts, and implementation by me." },
  { q: "Do you guarantee rankings?", a: "No. Nobody can honestly guarantee rankings. Google itself states that following best practices does not guarantee crawling, indexing, or ranking. What I do guarantee is that your site will have a clearer technical SEO foundation, better structure, stronger metadata, improved crawl signals, and a prioritized correction path." },
  { q: "How long does it take?", a: "Most audits are delivered within 48–72 hours." },
  { q: "Do you need access to my Base44 app?", a: "For the audit-only package, no. For Audit + Fix, yes — I need access so I can make the corrections." },
  { q: "Can I upgrade later?", a: "Yes. If you buy the audit and decide you want me to handle the fixes, you can upgrade to Audit + Fix." },
  { q: "What if my app needs SSR or prerendering?", a: "I will tell you in the audit. Not every app needs it, but some Base44 apps benefit from SSR or prerendering when metadata, social previews, or crawler visibility are limited." },
];

export default function SEOAuditPage() {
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

  const scrollToPricing = () =>
    document.getElementById('pricing')?.scrollIntoView({ behavior: "smooth" });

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

      <SEOHero
        onPrimary={() => handleBuyNow("audit")}
        onSecondary={() => handleBuyNow("audit-fix")}
      />

      <SEOFocusAreas items={focusAreas} />

      <SEOBestFit />

      <SEOPricing onBuy={handleBuyNow} />

      <SEOProcess />

      <ServiceFAQ items={faqItems} />

      <SEOFreeTools />

      <ServiceCTA
        headline="Stop guessing what's hurting your rankings."
        subheadline="Get a Base44 SEO Audit and know exactly what needs to be fixed. Choose your package, send your URL, and get a prioritized report with real corrections."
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
    </div>
  );
}