import React from "react";
import { Search, TrendingUp, FileSearch, Link as LinkIcon, Tag, Image, Globe, Smartphone } from "lucide-react";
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
  { icon: Tag, title: "Title Tags & Meta", desc: "Unique, keyword-rich titles and descriptions across every page", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/8b6ff4a70_generated_image.png" },
  { icon: FileSearch, title: "On-Page SEO", desc: "Headings, content structure, keyword targeting, internal linking", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/914db4764_generated_image.png" },
  { icon: LinkIcon, title: "Canonical & Indexing", desc: "Canonical tags, noindex rules, sitemap, robots.txt", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/87b82578d_generated_image.png" },
  { icon: Globe, title: "Open Graph & Social", desc: "OG tags, Twitter cards, social share previews", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/43d0cd2f3_generated_image.png" },
  { icon: TrendingUp, title: "Technical SEO", desc: "Page speed, Core Web Vitals, crawlability, structured data", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/49d51a83b_generated_image.png" },
  { icon: Smartphone, title: "Mobile SEO", desc: "Mobile-friendly checks, responsive issues, mobile-first indexing", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/9fa9f53ee_generated_image.png" },
  { icon: Image, title: "Image SEO", desc: "Alt text, file names, lazy loading, image dimensions", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/03941e281_generated_image.png" },
  { icon: Search, title: "Search Console Ready", desc: "Sitemap submission and indexing recommendations", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/5a8b34aad_generated_image.png" },
];

const faqItems = [
  { q: "What kinds of sites do you audit?", a: "Anything indexable — Base44 apps, marketing sites, local business sites, SaaS, e-commerce, blogs, and more. If Google can crawl it, I can audit it." },
  { q: "What's the difference between Audit and Audit + Fix?", a: "The $50 Audit gives you a full report plus copy-paste prompts you (or your AI tool) can use to apply the fixes yourself. The $125 Audit + Fix means I do the work for you after the audit." },
  { q: "Do you guarantee rankings?", a: "No legitimate SEO does. What I guarantee is that your site will follow proven on-page, technical, and structural SEO best practices that search engines reward." },
  { q: "How long does the audit take?", a: "Most audits are delivered within 48–72 hours. Audit + Fix usually adds another 2–5 business days depending on site size." },
  { q: "Do I need access to my site for the fix package?", a: "Yes. For the $125 fix add-on I'll need editor or admin access to whatever platform your site is built on." },
  { q: "Can I upgrade from Audit to Audit + Fix later?", a: "Yes. Buy the audit first, and if you want me to handle the fixes after, you can add the upgrade anytime." },
  { q: "What's your background?", a: "10 years working in SEO across local businesses, SaaS startups, and international brands — plus 30+ years building websites and apps." },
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