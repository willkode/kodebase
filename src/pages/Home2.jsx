import React from "react";
import { Helmet } from "react-helmet-async";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import V2Hero from "@/components/home2/v2/V2Hero";
import V2TrustBar from "@/components/home2/v2/V2TrustBar";
import V2FreeTools from "@/components/home2/v2/V2FreeTools";
import V2ExpertBridge from "@/components/home2/v2/V2ExpertBridge";
import V2PromptLibrary from "@/components/home2/v2/V2PromptLibrary";
import V2Videos from "@/components/home2/v2/V2Videos";
import V2Newsletter from "@/components/home2/v2/V2Newsletter";
import V2Blog from "@/components/home2/v2/V2Blog";
import V2Problem from "@/components/home2/v2/V2Problem";
import V2WorkWithMe from "@/components/home2/v2/V2WorkWithMe";
import V2Process from "@/components/home2/v2/V2Process";
import V2Proof from "@/components/home2/v2/V2Proof";
import V2HireFAQ from "@/components/home2/v2/V2HireFAQ";
import V2FinalCTA from "@/components/home2/v2/V2FinalCTA";

export default function Home2() {
  return (
    <div className="bg-[#0a0e17]">
      <SEO pageName="Home2" />

      {/* Base44 Expert structured data — Person + ProfessionalService + FAQPage */}
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Person",
            "@id": "https://kodebase.us/#willkode",
            "name": "Will Kode",
            "alternateName": "William Burgess",
            "url": "https://kodebase.us/Home2",
            "image": "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/fddc6a53f_1will-kode.png",
            "jobTitle": "Base44 Expert & Full-Stack Developer",
            "description": "Certified Base44 Expert and full-stack developer since 1997. Builds, fixes, and scales Base44 applications for founders and teams.",
            "knowsAbout": [
              "Base44",
              "Base44 development",
              "Base44 app building",
              "AI app development",
              "Prompt engineering",
              "Full-stack development",
              "Vibe coding"
            ],
            "hasCredential": {
              "@type": "EducationalOccupationalCredential",
              "credentialCategory": "Certification",
              "name": "Base44 Expert"
            },
            "sameAs": [
              "https://x.com/iamwillkode",
              "https://www.youtube.com/@kodebaseofficial",
              "https://www.tiktok.com/@kodebase",
              "https://www.linkedin.com/in/williamburgess86/"
            ],
            "worksFor": { "@id": "https://kodebase.us/#organization" }
          },
          {
            "@type": "ProfessionalService",
            "@id": "https://kodebase.us/#base44expert-service",
            "name": "Base44 Expert Services by Will Kode",
            "description": "Hire a certified Base44 Expert for custom Base44 app builds, emergency fixes, security audits, and ongoing support.",
            "provider": { "@id": "https://kodebase.us/#willkode" },
            "areaServed": "Worldwide",
            "url": "https://kodebase.us/services",
            "serviceType": [
              "Base44 App Development",
              "Base44 Emergency Repair",
              "Base44 Security Audit",
              "Base44 Consulting"
            ]
          },
          {
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What is a Base44 Expert?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "A Base44 Expert is a developer certified by Base44 with proven experience building, fixing, and scaling production apps on the Base44 platform. Will Kode is a certified Base44 Expert with 25+ years of full-stack development experience."
                }
              },
              {
                "@type": "Question",
                "name": "How do I hire a Base44 Expert?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "You can hire Will Kode, a certified Base44 Expert, directly through KodeBase. Services include custom Base44 builds, ER repair for broken apps, security audits, and ongoing KodeCare support."
                }
              },
              {
                "@type": "Question",
                "name": "What free Base44 resources does Will Kode offer?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Will Kode shares free Base44 tools (MVP Mapper, Code Review, Prompt Analyzer, Sentinel), expert prompts, video tutorials, and written guides — all at kodebase.us."
                }
              }
            ]
          }
        ]
      }} />

      {/* Inter Tight scoped to Home2 only via .font-h2v2 utility class */}
      <Helmet>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </Helmet>
      <style>{`.font-h2v2 { font-family: 'Inter Tight', system-ui, -apple-system, sans-serif; }`}</style>

      {/* 1. Hero — hire-first positioning */}
      <V2Hero />

      {/* 2. Trust signals / authority numbers */}
      <V2TrustBar />

      {/* 3. The problem — why most Base44 apps fail */}
      <V2Problem />

      {/* 4. Work With Me — services up front */}
      <V2WorkWithMe />

      {/* 5. How I work */}
      <V2Process />

      {/* 6. Proof / testimonials */}
      <V2Proof />

      {/* 7. FAQ — what serious clients ask first */}
      <V2HireFAQ />

      {/* 8. Bridge to free content — proof of expertise */}
      <V2ExpertBridge />

      {/* 9. Free Tools — same tools I use on paid projects */}
      <V2FreeTools />

      {/* 10. Prompt Library — more expertise on display */}
      <V2PromptLibrary />

      {/* 11. Latest Videos */}
      <V2Videos />

      {/* 12. Latest Blog */}
      <V2Blog />

      {/* 13. Newsletter signup */}
      <V2Newsletter />

      {/* 14. Final CTA */}
      <V2FinalCTA />
    </div>
  );
}