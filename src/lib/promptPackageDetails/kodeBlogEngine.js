// Detailed feature content for the Kode Blog Engine package.
// Used by the PromptPackageDetail page when slug === "kode-blog-engine".

export const kodeBlogEngineDetails = {
  hero: {
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/0f4ac0894_ChatGPTImageApr26202611_25_35AM.png",
    overline: "Kode Blog Engine",
    headline: "A complete AI auto-blogging system, built for SEO",
    subheadline:
      "22 professionally engineered prompts that walk your AI through building a full auto-blogging engine — AI article generation, SEO scoring, internal linking, content planning, scheduling, analytics, refresh recommendations, and repurposing — all wired into your app.",
    bullets: [
      "22 sequential build prompts",
      "AI articles + featured images",
      "SEO scoring & internal linking",
      "Approval, scheduling & auto-publish",
      "Analytics, refresh & repurposing",
    ],
  },

  stats: [
    { value: "22", label: "Prompts" },
    { value: "11", label: "Data Models" },
    { value: "12", label: "Admin Pages" },
    { value: "4", label: "Public Routes" },
  ],

  // Visual feature blocks with images
  spotlights: [
    {
      image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/c64c35223_generated_image.png",
      eyebrow: "AI Article Generation",
      title: "Full SEO articles, generated for you",
      copy: "The AI engine reads your brand profile, target keyword, search intent, audience, and content goal — then generates titles, slugs, outlines, full HTML/markdown, FAQs, meta titles & descriptions, OG fields, featured image prompts, category & tag suggestions, internal link suggestions, and CTAs. 17+ post types from how-to guides to pillar pages.",
      points: [
        "Title options + recommended title",
        "Outline, full body, FAQ, CTA",
        "Meta + Open Graph + Twitter fields",
        "Quality warnings & compliance notes",
      ],
    },
    {
      image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/a69419c15_generated_image.png",
      eyebrow: "SEO Scoring & Internal Linking",
      title: "Every post optimized — before it publishes",
      copy: "An SEO score panel grades each post across 20+ checks (title, slug, meta, headings, keyword usage, internal links, CTA, readability, etc.) with passed / warning / critical states. One-click 'Fix with AI' buttons rewrite weak fields. The internal linking system finds related posts, suggests anchor text, and applies links safely.",
      points: [
        "20+ SEO checks with score + status",
        "Fix-with-AI buttons for weak fields",
        "Pillar ↔ supporting article linking",
        "Block publishing on critical issues",
      ],
    },
    {
      image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/ae49f54d3_generated_image.png",
      eyebrow: "Analytics, Refresh & Repurposing",
      title: "Know what works — and turn one post into ten assets",
      copy: "Track pageviews, scroll depth, CTA clicks, traffic sources, and conversions. AI generates content refresh recommendations for old or decaying posts, and repurposes any blog post into LinkedIn, X threads, Reddit, email newsletters, SMS, video scripts, and in-app announcements.",
      points: [
        "Post, category & traffic-source analytics",
        "Refresh recommendations with priority",
        "Repurpose to 10+ marketing channels",
        "Optional Search Console integration",
      ],
    },
  ],

  // The full prompt list
  prompts: [
    { num: 1, title: "Full App Scan Before Building", desc: "Scans your existing app — pages, data models, permissions, navigation, SEO, sitemap, public routes, design — and produces a written implementation plan before writing any code." },
    { num: 2, title: "Build Core Blog Data Models", desc: "Creates 11 data models: BlogSettings, BlogPost, BlogCategory, BlogTag, BlogTopicCluster, BlogKeyword, BlogContentPlan, BlogPostAnalytics, BlogInternalLink, BlogContentRefreshRecommendation, BlogAutomationLog." },
    { num: 3, title: "Build Blog Admin UI Shell", desc: "Builds 12 admin pages: Blog Dashboard, Blog Posts, AI Blog Generator, Content Calendar, Content Plans, Keywords, Categories & Tags, Internal Linking, Content Refresh, Blog Analytics, Blog Settings, Blog Automation Logs." },
    { num: 4, title: "Build Public Blog Pages", desc: "Builds 4 public routes: blog index with featured + recent + filters + search, article detail with TOC + author + related posts, category pages, and tag pages — all with full SEO metadata, OG, Twitter cards, and structured data." },
    { num: 5, title: "Blog Settings & SEO Defaults", desc: "Settings page with general blog config, default author, SEO defaults (title/description templates, canonical base, OG image), AI defaults (tone, length, brand voice, banned/preferred words), publishing controls, and SEO automation toggles." },
    { num: 6, title: "Categories, Tags & Slug Management", desc: "Full category and tag management with SEO fields, slug auto-generation, duplicate prevention, unsafe character protection, length warnings, and inline category/tag picker inside the editor." },
    { num: 7, title: "AI Blog Post Generation Engine", desc: "Generates titles, slug, excerpt, outline, full article (HTML + markdown), FAQ, meta fields, OG fields, featured image prompt, alt text, category/tag suggestions, internal link suggestions, and CTA — across 17+ post types." },
    { num: 8, title: "Blog Editor & Manual Post Creation", desc: "Rich editor with mobile/SEO/social previews, word count, reading time, TOC preview, autosave, duplicate, archive, restore — plus full validation for title, slug, content, and publishing requirements." },
    { num: 9, title: "AI Featured Image Generation", desc: "Image generation panel inside the editor with prompt builder, 10 image styles, 4 aspect ratios, brand color/logo options, regenerate, replace, manual upload, alt text, and social preview." },
    { num: 10, title: "SEO Scoring & Optimization Checklist", desc: "Analyzes 20+ SEO factors, returns score + status + passed/warnings/critical issues + recommendations. 'Fix with AI' buttons for title, meta, intro, FAQ, CTA, headings, internal links, and keyword stuffing." },
    { num: 11, title: "Internal Linking System", desc: "AI suggests internal links between posts based on titles, keywords, categories, tags, and topic clusters. Apply, reject, or edit anchor text. Pillar ↔ supporting article linking with natural anchors." },
    { num: 12, title: "Content Planning & Auto-Fill Calendar", desc: "Create content plans with goals, audience, topic clusters, keywords, and content mix. AI generates a strategic list of post ideas, assigns keywords/intent/dates, and bulk-creates draft posts on the calendar." },
    { num: 13, title: "Blog Scheduling & Auto-Publishing", desc: "Schedule, cancel, reschedule, and publish-now actions. A scheduled processor runs every 5 minutes, locks posts, validates, publishes, refreshes the sitemap, and logs success/failure." },
    { num: 14, title: "Approval Workflow", desc: "Draft → needs review → approved → rejected → revision flow with permission gates, approval queue, badges, notes, history, and clear messaging on what's blocking publishing." },
    { num: 15, title: "Blog Analytics Tracking", desc: "Tracks pageviews, unique visitors, time on page, scroll depth (25/50/75/100%), CTA clicks, internal link clicks, and conversions. Full analytics dashboard with overview, post-level, and content performance views." },
    { num: 16, title: "Search Console Integration (Optional)", desc: "Optional Google Search Console integration with property selector, query data sync, and SEO insights — high impressions/low CTR, position 4-15 opportunities, declining pages, and missing keywords." },
    { num: 17, title: "Content Refresh Recommendations", desc: "AI identifies old, weak, decaying, or under-optimized posts and generates prioritized refresh recommendations across 13 recommendation types (update title, expand content, refresh intro, target new keyword, etc.)." },
    { num: 18, title: "AI Repurposing to Marketing Channels", desc: "Turn any blog post into a LinkedIn post, X/Twitter post or thread, Reddit discussion, email newsletter, SMS promo, social image prompt, lead magnet outline, video script, YouTube description, FAQ content, or in-app announcement." },
    { num: 19, title: "Blog Automation Logs & Error Handling", desc: "Logs every event (settings, posts, AI, SEO, internal links, approval, scheduling, publishing, analytics, refresh, repurpose). User-friendly errors with action buttons and admin recovery tools (retry, re-run, export logs)." },
    { num: 20, title: "Admin Controls, Limits & Safety", desc: "Feature toggles, publishing safety rules (require SEO score, featured image, meta, category), AI usage limits (per day), content quality controls (min/max word count, banned phrases), notifications, and granular permissions." },
    { num: 21, title: "Final QA & Security Audit", desc: "Audits app integration, data security, public blog security, settings, categories, AI generation, editor, images, SEO, approval, scheduling, publishing, internal linking, analytics, refresh, mobile, and performance — returns bugs and fixes." },
    { num: 22, title: "Production Readiness Pass", desc: "Setup guidance, environment variable checklist, empty states, first-run checklist, safety warnings (AI content review, unsupported claims, slug changes), and final visual/UX polish for launch." },
  ],

  bestFor: [
    "SaaS founders running content marketing",
    "Agencies producing client blog content at scale",
    "Local businesses targeting local SEO",
    "Coaches & creators building authority",
    "Ecommerce running product education content",
    "Anyone tired of paying for separate blog + SEO tools",
  ],

  faq: [
    { q: "How do these prompts work?", a: "You run them in order inside your AI builder (Base44, Cursor, ChatGPT, Claude). Each prompt is a self-contained step that builds part of the system safely on top of your existing app." },
    { q: "Will it break my existing app?", a: "Prompt 1 is a full app scan that produces an implementation plan before any code is written. Every prompt is designed to be additive and respect your existing pages, data models, permissions, and SEO setup." },
    { q: "Does it work if my app already has a blog?", a: "Yes. The app scan in Prompt 1 identifies any existing blog/content system and the implementation plan integrates with it instead of duplicating." },
    { q: "Do I need an AI provider?", a: "Yes — for AI article and image generation you'll need an AI provider key (OpenAI, Claude, etc.) and optionally an image provider. The setup checklist walks you through it." },
    { q: "What about Search Console?", a: "Search Console integration is optional. If your app already supports Google OAuth, you can connect it. Otherwise, the system works fine with built-in analytics." },
    { q: "Do I need to be technical?", a: "No. The prompts handle the heavy lifting. If you can paste prompts into your AI builder and add API keys as secrets, you can ship this system." },
    { q: "What's included with done-for-you setup?", a: "I'll run the prompts inside your Base44 app, configure your AI/image providers, set up the public blog routes, and hand you a working auto-blogging system." },
    { q: "Which AI tools do these work with?", a: "Any of them. Base44, ChatGPT, Claude, Cursor, Gemini — the prompts are platform-agnostic." },
    { q: "Is this a subscription?", a: "No. One-time purchase. Lifetime access. Lifetime updates." },
  ],
};