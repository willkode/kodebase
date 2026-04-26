// Detailed feature content for the Kode Marketing Engine Pro all-in-one bundle.
// Used by the PromptPackageDetail page when slug === "kode-marketing-engine-pro".

export const kodeMarketingEngineProDetails = {
  hero: {
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/c6983f222_ChatGPTImageApr26202611_19_02AM.png",
    overline: "Kode Marketing Engine Pro",
    headline: "The complete all-in-one marketing system",
    subheadline:
      "Every Kode marketing engine — Social, Email, SMS, and Blog — bundled together into one unified system. 87 professionally engineered prompts that turn your app into a full multi-channel marketing platform.",
    bullets: [
      "All 4 marketing engines included",
      "87 sequential build prompts",
      "Social + Email + SMS + Blog",
      "Cross-channel repurposing",
      "Save $50 vs. buying separately",
    ],
  },

  stats: [
    { value: "87", label: "Total Prompts" },
    { value: "4", label: "Marketing Engines" },
    { value: "49", label: "Data Models" },
    { value: "44", label: "Pages Built" },
  ],

  // Visual feature blocks — one for each included engine
  spotlights: [
    {
      image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/274503363_54e08752-890e-4091-b8e9-ce5399c71d4f.png",
      eyebrow: "Included · Kode Social Studio",
      title: "Social media marketing — across X, Reddit & LinkedIn",
      copy: "22 prompts that build a complete social media engine into your app: brand profile, AI content generation, image workflows, approvals, scheduling, auto-posting, analytics, and AI insights. Platform-tuned for X/Twitter, Reddit, and LinkedIn.",
      points: [
        "AI content + image generation",
        "Approval, scheduling & auto-posting",
        "X/Twitter, Reddit & LinkedIn",
        "Analytics + AI insights",
      ],
    },
    {
      image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/f964a639a_ChatGPTImageApr26202610_56_15AM.png",
      eyebrow: "Included · Kode Email Engine",
      title: "Email marketing — powered by Resend",
      copy: "21 prompts that build a full email marketing system: contacts, segments, AI campaigns, drip sequences, scheduling, Resend webhooks, suppression lists, and analytics with AI insights.",
      points: [
        "AI campaigns + drip sequences",
        "Resend-powered sending & webhooks",
        "Approval, scheduling & auto-send",
        "Analytics, AI insights & suppression",
      ],
    },
    {
      image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/29f7f8844_ChatGPTImageApr26202611_09_13AM.png",
      eyebrow: "Included · Kode SMS Engine",
      title: "SMS marketing — powered by Twilio",
      copy: "22 prompts that build a complete SMS marketing engine: contacts, consent, AI campaigns, sequences, scheduling, Twilio webhooks, inbound replies, link tracking, and analytics — all STOP/START/HELP compliant.",
      points: [
        "AI campaigns + drip sequences",
        "Twilio-powered sending & callbacks",
        "STOP/START/HELP handled correctly",
        "Inbound inbox, link tracking & analytics",
      ],
    },
    {
      image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/0f4ac0894_ChatGPTImageApr26202611_25_35AM.png",
      eyebrow: "Included · Kode Blog Engine",
      title: "Auto-blogging — built for SEO",
      copy: "22 prompts that build a full auto-blogging system: AI articles, featured images, SEO scoring, internal linking, content planning, scheduling, analytics, refresh recommendations, and repurposing to every other channel.",
      points: [
        "AI articles + featured images",
        "SEO scoring & internal linking",
        "Content planning & auto-publish",
        "Refresh recommendations + repurposing",
      ],
    },
  ],

  // Show all 4 engine summaries instead of listing every individual prompt
  prompts: [
    { num: 1, title: "Kode Social Studio (22 Prompts)", desc: "Full app scan, 9 data models, 7 pages, brand profile, OAuth for X/Reddit/LinkedIn, AI content generation, image workflows, approval, scheduling, auto-posting, platform-specific publishing, analytics, AI insights, calendar auto-fill, admin controls, error handling, QA, and production readiness." },
    { num: 2, title: "Kode Email Engine (21 Prompts)", desc: "Full app scan, 13 data models, 12 pages, Resend setup, contact management, segments, AI campaign generation, email builder, approval, scheduling, auto-send, drip sequences, Resend webhooks, suppression, analytics, AI insights, newsletter generator, signup forms, admin controls, error handling, QA, and production readiness." },
    { num: 3, title: "Kode SMS Engine (22 Prompts)", desc: "Full app scan, 16 data models, 13 pages, Twilio setup, contact management, consent & double opt-in, segments, AI SMS generation, builder with short links, approval, scheduling, auto-send, sequences, Twilio status callbacks, inbound webhook & inbox, link tracking, analytics, AI insights, signup forms, admin controls, error handling, QA, and production readiness." },
    { num: 4, title: "Kode Blog Engine (22 Prompts)", desc: "Full app scan, 11 data models, 12 admin + 4 public pages, blog settings, categories/tags, AI article generation, editor, AI featured images, SEO scoring, internal linking, content planning & auto-fill calendar, scheduling, approval, analytics, optional Search Console, refresh recommendations, repurposing, admin controls, error handling, QA, and production readiness." },
  ],

  bestFor: [
    "Founders building a complete marketing platform",
    "Agencies running multi-channel campaigns for clients",
    "SaaS operators scaling content across every channel",
    "Apps that need social + email + SMS + blog in one place",
    "Anyone tired of stitching together 4+ separate tools",
    "Builders who want to ship a real marketing engine fast",
  ],

  faq: [
    { q: "What's the difference between this and the individual packages?", a: "Pro is the all-in-one bundle — all 4 engines (Social, Email, SMS, Blog) combined. Buying them separately would be $300; Pro is $250 and saves you $50." },
    { q: "Do I need all 4 engines?", a: "Most teams running real marketing do — content needs to flow between channels. But if you only need one or two, you can buy them individually." },
    { q: "Do the engines work together?", a: "Yes. The Blog Engine includes a repurposing prompt that turns blog posts into LinkedIn, X threads, Reddit, email newsletters, and SMS — feeding the other 3 engines automatically." },
    { q: "What integrations do I need?", a: "Resend (email), Twilio (SMS), and X/Reddit/LinkedIn API credentials (social). The Blog Engine is fully self-contained. Setup checklists walk you through each one." },
    { q: "Will it break my existing app?", a: "Each engine starts with a full app scan that produces an implementation plan before any code is written. Every prompt is additive and respects your existing structure." },
    { q: "What's included with done-for-you setup?", a: "I'll run all 87 prompts inside your Base44 app, configure Resend, Twilio, and your social/AI provider credentials, and hand you a working multi-channel marketing system." },
    { q: "Which AI tools do these work with?", a: "Any of them. Base44, ChatGPT, Claude, Cursor, Gemini — the prompts are platform-agnostic." },
    { q: "Do I need to be technical?", a: "No. The prompts handle the heavy lifting. If you can paste prompts into your AI builder and add API keys as secrets, you can ship the whole stack." },
    { q: "Is this a subscription?", a: "No. One-time purchase. Lifetime access. Lifetime updates to all 4 engines." },
  ],
};