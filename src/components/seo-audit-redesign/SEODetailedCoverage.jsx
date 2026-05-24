import React from "react";
import { Tag, Heading1, Link as LinkIcon, FileCheck2, Search, Globe, FileSearch, Gauge, Smartphone, Image, Database, Layers } from "lucide-react";

const AREAS = [
  {
    num: "01",
    icon: Tag,
    title: "Title Tags & Meta Descriptions",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/212cca7ab_generated_image.png",
    intro: "Your page title is one of the first signals search engines and users see. Weak titles hurt clicks. Duplicate titles confuse search engines. Missing descriptions make your pages look generic in search results.",
    checks: [
      "Unique title tags for every important page",
      "Keyword-focused page titles",
      "Proper title length",
      "Strong meta descriptions",
      "Duplicate or missing metadata",
      "Route-specific metadata inside Base44",
    ],
    why: "If every page says the same thing, Google has less context. If your search preview is weak, fewer people click.",
  },
  {
    num: "02",
    icon: Heading1,
    title: "Page Headings & Content Structure",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/d406c87bb_generated_image.png",
    intro: "A good page needs a clear structure. That means one strong main heading, clean subheadings, and content that explains the page topic clearly.",
    checks: [
      "Proper H1 usage",
      "H2 and H3 structure",
      "Thin content",
      "Missing page context",
      "Keyword alignment",
      "Repeated or confusing headings",
      "Landing page clarity",
    ],
    why: "Search engines use page structure to better understand the content. Visitors use it to decide if they are in the right place.",
  },
  {
    num: "03",
    icon: LinkIcon,
    title: "Internal Linking",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/dd3dc698e_generated_image.png",
    intro: "Internal linking is one of the most overlooked SEO problems in Base44 apps. If your pages do not link to each other properly, search engines may struggle to discover your content, understand page relationships, or identify your most important pages.",
    checks: [
      "Navigation links",
      "Footer links",
      "Contextual links inside content",
      "Links between service pages",
      "Links from homepage to important pages",
      "Orphan pages",
      "Broken internal links",
      "Anchor text quality",
    ],
    why: "Internal links help search engines find pages and understand which pages matter most. They also help users move through your site without getting lost.",
  },
  {
    num: "04",
    icon: FileCheck2,
    title: "Canonical Tags & Duplicate Content",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/9a7d7e5c6_generated_image.png",
    intro: "Base44 apps can accidentally create duplicate or near-duplicate pages. Canonical tags tell search engines which version of a page should be treated as the main version.",
    checks: [
      "Missing canonical tags",
      "Incorrect canonical URLs",
      "Duplicate route issues",
      "HTTP vs HTTPS conflicts",
      "www vs non-www conflicts",
      "Trailing slash inconsistencies",
      "Parameter-based duplicate pages",
    ],
    why: "If Google sees multiple versions of the same page, ranking signals can get split instead of strengthening one main page.",
  },
  {
    num: "05",
    icon: Search,
    title: "Indexing & Crawlability",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/4281f4dd9_generated_image.png",
    intro: "Not every page should be indexed. But your important pages absolutely should be.",
    checks: [
      "Robots.txt",
      "Sitemap.xml",
      "Noindex tags",
      "Blocked pages",
      "Crawl errors",
      "Search Console readiness",
      "Important pages missing from sitemap",
      "Pages that should not appear in search",
    ],
    why: "If Google cannot crawl or index your important pages, they will not rank. If Google indexes low-value or private pages, it can weaken your overall search quality.",
  },
  {
    num: "06",
    icon: Globe,
    title: "Open Graph & Social Preview Tags",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/0e3437e07_generated_image.png",
    intro: "SEO is not just Google. When someone shares your link on LinkedIn, Facebook, Discord, Slack, or X, your preview should look professional.",
    checks: [
      "Open Graph title",
      "Open Graph description",
      "Open Graph image",
      "Twitter card tags",
      "Social preview image size",
      "Route-specific social previews",
      "Broken or generic previews",
    ],
    why: "Bad previews reduce clicks. Generic previews make your brand look unfinished. Strong previews make your links more clickable and trustworthy.",
  },
  {
    num: "07",
    icon: FileSearch,
    title: "Technical SEO",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/5f709fb9a_generated_image.png",
    intro: "Technical SEO is the foundation. If your site has crawl issues, broken structure, missing files, bad redirects, or weak rendering, content alone will not fix it.",
    checks: [
      "Crawlability",
      "Redirect issues",
      "Broken links",
      "JavaScript rendering concerns",
      "Sitemap setup",
      "Robots.txt setup",
      "Structured data",
      "Route structure",
      "Status codes",
      "Page accessibility signals",
    ],
    why: "Technical SEO helps search engines access, understand, and trust your site.",
  },
  {
    num: "08",
    icon: Gauge,
    title: "Core Web Vitals & Page Speed",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/8910a363c_generated_image.png",
    intro: "A slow site loses visitors. Google's Core Web Vitals measure real-world user experience — loading performance, interactivity, and visual stability. Google references LCP, INP, and CLS as Core Web Vitals metrics.",
    checks: [
      "Largest Contentful Paint (LCP)",
      "Interaction to Next Paint (INP)",
      "Cumulative Layout Shift (CLS)",
      "Mobile speed",
      "Image size issues",
      "Render-blocking assets",
      "Layout shifts",
      "Heavy scripts",
      "Slow-loading pages",
    ],
    why: "Better performance helps users stay longer, click more, and convert better. It can also support better search performance when competing pages are similar.",
  },
  {
    num: "09",
    icon: Smartphone,
    title: "Mobile SEO",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/d56bc9f64_generated_image.png",
    intro: "Most users search from mobile. If your Base44 app looks good on desktop but feels broken on mobile, rankings and conversions can suffer.",
    checks: [
      "Mobile layout issues",
      "Tap target spacing",
      "Text readability",
      "Responsive sections",
      "Mobile navigation",
      "Mobile page speed",
      "Mobile-first content structure",
    ],
    why: "Google primarily evaluates mobile usability because users search heavily on mobile. A poor mobile experience can cost you traffic and leads.",
  },
  {
    num: "10",
    icon: Image,
    title: "Image SEO",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/12c47359c_generated_image.png",
    intro: "Images can help or hurt your SEO. Unoptimized images slow down your site. Missing alt text gives search engines and accessibility tools less context.",
    checks: [
      "Missing alt text",
      "Poor file names",
      "Oversized images",
      "Missing width and height",
      "Lazy loading",
      "Image compression",
      "Hero image performance",
      "Social preview image quality",
    ],
    why: "Good image SEO improves page speed, accessibility, and search clarity.",
  },
  {
    num: "11",
    icon: Database,
    title: "Structured Data",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/47247ff6c_generated_image.png",
    intro: "Structured data gives search engines extra context about your content. Google uses structured data to better understand page content and may use it for enhanced search result features when eligible.",
    checks: [
      "Organization schema",
      "Local business schema",
      "Service schema",
      "Article schema",
      "FAQ schema",
      "Breadcrumb schema",
      "Missing or invalid JSON-LD",
    ],
    why: "Structured data helps search engines understand what your site represents, what services you offer, and how your pages relate to each other.",
  },
  {
    num: "12",
    icon: Layers,
    title: "Base44-Specific SEO Issues",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/98691747a_generated_image.png",
    intro: "This is where most generic SEO audits fall short. Base44 apps have unique SEO challenges because they are often built as single-page applications.",
    checks: [
      "React Helmet Async setup",
      "Route-based metadata",
      "Dynamic title and description handling",
      "Client-rendered metadata issues",
      "Social preview rendering problems",
      "Sitemap generation",
      "Public page structure",
      "Internal route crawlability",
      "SSR or prerendering need",
      "Search Console validation",
    ],
    why: "A normal SEO audit may tell you what is wrong. This gives you Base44-specific corrections you can actually use.",
  },
];

export default function SEODetailedCoverage() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            What this covers — in detail
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
            12 areas. Every Base44 SEO failure pattern.
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            For each area below: what I check, and why it matters for your rankings.
          </p>
        </div>

        <div className="space-y-5">
          {AREAS.map((area) => {
            const Icon = area.icon;
            return (
              <article
                key={area.num}
                className="bg-[#161b22] border border-gray-800 hover:border-gray-700 rounded-2xl p-6 md:p-8 transition-colors"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  {/* LEFT: heading + intro + checklist */}
                  <div>
                    <div className="flex items-start gap-4 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-red-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-mono text-red-400 mb-1 tracking-wider">
                          {area.num}
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight leading-tight">
                          {area.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-5">
                      {area.intro}
                    </p>

                    <div className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-3">
                      I check
                    </div>
                    <ul className="space-y-1.5">
                      {area.checks.map((c) => (
                        <li key={c} className="flex items-start gap-2 text-gray-300 text-sm">
                          <span className="text-green-400 font-bold mt-0.5">✓</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* RIGHT: image + why it matters */}
                  <div className="flex flex-col gap-5">
                    {area.image && (
                      <div className="rounded-xl overflow-hidden border border-gray-800 bg-[#0d1117]">
                        <img
                          src={area.image}
                          alt={area.title}
                          loading="lazy"
                          className="w-full h-48 md:h-56 object-cover"
                        />
                      </div>
                    )}
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-3">
                        Why it matters
                      </div>
                      <p className="text-gray-300 text-sm leading-relaxed bg-[#0d1117] border border-gray-800 rounded-lg p-4">
                        {area.why}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}