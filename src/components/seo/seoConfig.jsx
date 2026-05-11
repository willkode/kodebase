// Single source of truth for per-route SEO metadata.
// Each entry: { title, description, ogImage?, breadcrumbs?, type? }
// Title rule: max ~60 chars, leads with primary keyword. " | KodeBase" appended automatically downstream.
// Description rule: max ~160 chars, benefit-first, never duplicates title.

export const SITE_URL = "https://kodebase.us";
export const SITE_NAME = "KodeBase";
export const DEFAULT_OG_IMAGE = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png";

export const ROUTE_SEO = {
  // ── Tier 1: Revenue critical ─────────────────────────────────────────────
  home: {
    title: "Base44 Expert – Learn, Build & Hire | Will Kode",
    description: "Build full-stack apps with AI faster. Free tools, expert prompts, and pro services from a 30-year developer to ship without burning credits.",
  },
  proMembership: {
    title: "Pro Membership — Unlimited AI Build Tools",
    description: "Stop wasting credits on broken apps. Unlimited MVP Mapper, Code Review, Prompt Studio, KodeAudit, Sentinel and every future tool — $15/mo.",
    breadcrumbs: [{ name: "Products", url: "/" }, { name: "Pro Membership", url: "/pro-membership" }],
  },
  premiumApps: {
    title: "Premium Apps — Production-Ready Base44 Apps",
    description: "Skip months of building. Buy fully-built, audited Base44 apps you can launch and customize today — designed for real revenue, not demos.",
  },
  // Services
  services: {
    title: "Services — Build, Fix, Audit & Launch With Will Kode",
    description: "Expert services for AI-built apps: 1-on-1 sessions, emergency repair, security audits, custom builds, and ongoing care. Pick what you need.",
  },
  kodeSessions: {
    title: "Kode Sessions — 1-on-1 Expert Sessions",
    description: "Get unstuck fast. Book a focused session with a 30-year developer to plan, debug, or architect your AI-built app the right way.",
    breadcrumbs: [{ name: "Services", url: "/services" }, { name: "Kode Sessions", url: "/services/kode-sessions" }],
  },
  erService: {
    title: "ER Service — Emergency App Repair for Vibe Coders",
    description: "App broken right before launch? Get rapid expert repair on production-breaking bugs, failing deploys, and AI-generated code that fell apart.",
    breadcrumbs: [{ name: "Services", url: "/services" }, { name: "ER Service", url: "/services/er-service" }],
  },
  securityAudit: {
    title: "Security Audit + Fix — Lock Down Your Base44 App",
    description: "Full security review of your Base44 app: RLS, auth, exposure, exploit paths. We find the holes and fix them before attackers do.",
    breadcrumbs: [{ name: "Services", url: "/services" }, { name: "Security Audit", url: "/services/security-audit" }],
  },
  seoAudit: {
    title: "SEO Audit + Fix — Get Your App Found on Google",
    description: "Hands-on SEO audit and implementation for AI-built apps: meta, schema, sitemaps, and content fixes that actually move rankings.",
    breadcrumbs: [{ name: "Services", url: "/services" }, { name: "SEO Audit", url: "/services/seo-audit" }],
  },
  sentinelPro: {
    title: "Sentinel Pro — 24/7 App Security Monitoring",
    description: "Premium continuous monitoring for shipped Base44 apps. Real-time alerts, actor logs, and incident response so threats never sit unnoticed.",
    breadcrumbs: [{ name: "Services", url: "/services" }, { name: "Sentinel Pro", url: "/services/sentinel-pro" }],
  },
  kodeCare: {
    title: "KodeCare — Monthly Support Retainers for Your App",
    description: "Ongoing developer support for your Base44 app: bug fixes, feature work, audits, and priority help every month from a senior dev.",
    breadcrumbs: [{ name: "Services", url: "/services" }, { name: "KodeCare", url: "/services/kodecare" }],
  },
  hireMe: {
    title: "Hire Me — Custom App Development by Will Kode",
    description: "Hire a 30-year developer to design, build, or rescue your custom AI-powered app. Production-grade work for serious founders.",
    breadcrumbs: [{ name: "Services", url: "/services" }, { name: "Hire Me", url: "/services/hire-me" }],
  },
  goToMarket: {
    title: "Go-To-Market Service — Launch Your App With a Plan",
    description: "Strategic launch support for AI-built apps: positioning, content, distribution, and conversion infrastructure that actually ships customers.",
    breadcrumbs: [{ name: "Services", url: "/services" }, { name: "Go To Market", url: "/services/go-to-market" }],
  },
  socialMediaCommandCenter: {
    title: "AI Social Media Command Center — Built Into Your App",
    description: "Add an AI-powered social media engine directly inside your Base44 app: post, schedule, and grow on autopilot from one console.",
    breadcrumbs: [{ name: "Services", url: "/services" }, { name: "AI Social Media Command Center", url: "/services/social-media-command-center" }],
  },
  promptPackages: {
    title: "Premium Prompt Packages — Production-Ready Systems",
    description: "Drop-in prompt packages for Base44 apps: CRM, support, blog, social, marketing, security. Engineered by Will Kode to ship fast.",
    breadcrumbs: [{ name: "Products", url: "/" }, { name: "Prompt Packages", url: "/services/prompt-packages" }],
  },
  // ── Tier 2: Content & Tools ──────────────────────────────────────────────
  resources: {
    title: "Blog & Guides — Vibe Coding Tutorials, Articles & Tips",
    description: "Hands-on tutorials, guides, and articles on AI-assisted coding, prompt engineering, Base44, and shipping real products with AI.",
  },
  videos: {
    title: "Videos — Live Builds, Tutorials & Vibe Coding Lessons",
    description: "Watch live AI builds, prompt engineering walkthroughs, and full-stack tutorials from a 30-year developer building in public.",
  },
  streams: {
    title: "Past Streams — Live Build Replays & AI Coding Sessions",
    description: "Replay past KodeBase live streams: AI-built apps from idea to launch, prompt engineering sessions, and unfiltered building in public.",
  },
  events: {
    title: "Events — Live Builds, Workshops & Q&A Streams",
    description: "Catch upcoming KodeBase live events: AI build sessions, prompt workshops, and developer Q&A. RSVP for reminders so you never miss one.",
  },
  portfolio: {
    title: "Portfolio — Apps Built by Will Kode",
    description: "Real Base44 apps designed and built by Will Kode. Live products, case studies, and the prompt engineering behind each launch.",
  },
  gallery: {
    title: "Gallery — KodeBase Highlights & Showcase",
    description: "Visual tour of KodeBase tools, apps, services, and content. See what's been built, what's shipping, and what's coming next.",
  },
  contest: {
    title: "App Idea Contest — Win Your App Built for Free",
    description: "Submit your app idea and Will Kode builds the winner for free. Open monthly to founders ready to launch with AI but stuck on execution.",
  },
  tools: {
    title: "Free AI Tools for Builders — MVP, Prompts, Audits",
    description: "Free, production-grade AI tools: plan MVPs, engineer prompts, scan code, audit security. Built by a 30-year developer for real shippers.",
  },
  mvpMapper: {
    title: "MVP Mapper — Plan Your App Before You Build It",
    description: "Free AI tool that maps every feature, flow, and requirement of your app idea so you stop burning credits on broken builds.",
    breadcrumbs: [{ name: "Tools", url: "/Tools" }, { name: "MVP Mapper", url: "/MVPMapper" }],
  },
  codeReview: {
    title: "AI Code Review — Find Bugs & Security Holes Fast",
    description: "Free AI-powered code analysis for Base44 apps. Surface bugs, security risks, and architecture issues before users find them.",
    breadcrumbs: [{ name: "Tools", url: "/Tools" }, { name: "Code Review", url: "/CodeReview" }],
  },
  promptAnalyzer: {
    title: "AI Prompt Analyzer – Score & Optimize Prompts | KodeBase",
    description: "Analyze, score, and optimize your AI prompts for ChatGPT, Claude, Gemini, and more. Find weaknesses, improve structure, and get better responses instantly.",
    breadcrumbs: [{ name: "Tools", url: "/Tools" }, { name: "Prompt Analyzer", url: "/PromptAnalyzer" }],
  },
  promptEngine: {
    title: "Prompt Engine — Generate & Manage Pro AI Prompts",
    description: "Free tool to generate, organize, and reuse high-leverage prompts across your AI-built apps. Stop rewriting the same prompt 12 times.",
    breadcrumbs: [{ name: "Tools", url: "/Tools" }, { name: "Prompt Engine", url: "/PromptEngine" }],
  },
  apiLibrary: {
    title: "API Library — Ready-to-Use AI API Prompts",
    description: "Curated, copy-paste API prompts you can drop straight into your Base44 builds. Skip the integration grind and ship features faster.",
    breadcrumbs: [{ name: "Tools", url: "/Tools" }, { name: "API Library", url: "/APILibrary" }],
  },
  sentinel: {
    title: "Sentinel — Continuous Security Monitoring for Apps",
    description: "Free tier of always-on security monitoring for Base44 apps. Get alerts on suspicious activity, exposed events, and account threats.",
    breadcrumbs: [{ name: "Tools", url: "/Tools" }, { name: "Sentinel", url: "/Sentinel" }],
  },
  kodeAudit: {
    title: "KodeAudit — AI Security & RLS Auditor for Base44",
    description: "Free AI-powered security audit for Base44 apps. Scan RLS rules, expose risk patterns, and catch security holes before launch.",
    breadcrumbs: [{ name: "Tools", url: "/Tools" }, { name: "KodeAudit", url: "/kodeaudit" }],
  },
  promptLibrary: {
    title: "Prompt Library — Expert AI Prompts by Will Kode",
    description: "Free library of battle-tested AI prompts for Base44 apps and beyond. Plug-and-play prompts written by a 30-year developer.",
  },
  superAgent: {
    title: "SuperAgent — Master the Base44 AI Agent",
    description: "Learn how to use Base44's SuperAgent end-to-end: setup, advanced prompts, and real-world workflows that ship working features.",
    breadcrumbs: [{ name: "Learn", url: "/" }, { name: "SuperAgent", url: "/learn/superagent" }],
  },
  agentSkills: {
    title: "Agent Skills — Extend Base44 AI With Drop-In Skills",
    description: "Full guide to Base44 Agent Skills: what they are, how to install them, and battle-tested skills you can add to your apps today.",
    breadcrumbs: [{ name: "Learn", url: "/" }, { name: "Agent Skills", url: "/learn/agent-skills" }],
  },
  aiLlmGuide: {
    title: "AI & LLM Guide — Pick the Right Model for the Job",
    description: "Plain-English guide to LLMs: which models to use, what they cost, and how to actually pick the right AI for your app or workflow.",
    breadcrumbs: [{ name: "Learn", url: "/" }, { name: "AI & LLM Guide", url: "/learn/ai-llm-guide" }],
  },
  // ── Tier 3: Static & supporting ──────────────────────────────────────────
  about: {
    title: "Base44 Expert — Will Kode | OG Partner & Trusted Moderator",
    description: "Will Kode is the Base44 Expert: OG Partner (top 3 signups), Founding Ambassador, Discord & Reddit Moderator. Featured by Base44. Direct access to the dev team.",
  },
  community: {
    title: "Community — Join the KodeBase Discord",
    description: "Join an active Discord of vibe coders shipping real apps with AI. Share builds, get help, and connect with builders who actually ship.",
  },
  contact: {
    title: "Contact — Reach Will Kode at KodeBase",
    description: "Questions, partnerships, or project requests? Reach out and Will Kode will personally read it. Most replies inside one business day.",
  },
  affiliate: {
    title: "Affiliate Program — Earn Recurring Revenue With KodeBase",
    description: "Promote KodeBase tools, services, and Pro membership. Earn recurring commission on every customer you refer. Apply in two minutes.",
  },
  bookOnboarding: {
    title: "Book Onboarding — KodeBase Welcome Call",
    description: "Pick a time for a free KodeBase onboarding call. We'll map your goals, show the right tools, and get you shipping faster with AI.",
  },
  privacy: {
    title: "Privacy Policy — KodeBase",
    description: "How KodeBase collects, uses, and protects your data. Plain-language privacy policy covering accounts, payments, and analytics.",
  },
  terms: {
    title: "Terms of Service — KodeBase",
    description: "The rules for using KodeBase tools, services, and memberships. Read before you sign up so there are no surprises later.",
  },
  cookies: {
    title: "Cookie Policy — KodeBase",
    description: "How KodeBase uses cookies and similar technologies, what's tracked, and how to control your preferences.",
  },
  // ── Tier 4: Tool LPs ─────────────────────────────────────────────────────
  mvpMapperLP: {
    title: "MVP Mapper Landing — Plan Your App With AI",
    description: "Stop guessing what to build. The MVP Mapper turns a one-line idea into a full feature, flow, and requirements plan in minutes.",
  },
  promptAnalyzerLP: {
    title: "Prompt Analyzer Landing — Score Any AI Prompt",
    description: "See how good your prompt actually is. Get a detailed score, weakness report, and an optimized rewrite — for free.",
  },
  promptGeneratorLP: {
    title: "Prompt Generator Landing — Engineer Pro Prompts",
    description: "Turn rough ideas into production-grade AI prompts. Built for builders who are tired of rewriting the same prompt 12 times.",
  },
  apiLibraryLP: {
    title: "API Library Landing — Ready-Made AI API Prompts",
    description: "Plug-and-play API prompts for the most common integrations. Drop them into your Base44 app and ship features the same day.",
  },
  codeQualityReviewerLP: {
    title: "Code Quality Reviewer — Catch Bugs Before Users Do",
    description: "AI-powered code review built for vibe coders. Find bugs, security risks, and architectural smells before your users ever see them.",
  },
  mvpStudioLP: {
    title: "MVP Studio Landing — Plan, Prompt & Ship",
    description: "Everything you need to take an idea to a working MVP: planning, prompts, and tasks in one streamlined builder workflow.",
  },
  uiGeneratorLP: {
    title: "UI Generator Landing — AI-Designed App Interfaces",
    description: "Generate clean, on-brand UI for your AI-built apps with prompts engineered to produce production-ready components.",
  },
  tasksLP: {
    title: "Tasks Landing — AI-Generated Build Task Lists",
    description: "Auto-generate a clean, ordered task list for your MVP. Stop staring at a blank board — start shipping the right things first.",
  },
  spacesLP: {
    title: "Spaces Landing — Organize Your App Builds",
    description: "Group your projects, prompts, and tasks into Spaces so multi-app builders stay organized as the portfolio grows.",
  },
  resourcesLP: {
    title: "Resources Landing — Tutorials & Vibe Coding Guides",
    description: "A curated home for the best tutorials, guides, and articles on AI-assisted coding, prompt engineering, and shipping with Base44.",
  },
};

export const buildBlogPostUrl = (post) => {
  const cat = (post?.categories?.[0] || "guides")
    .toLowerCase()
    .replace(/\s+&\s+/g, "-and-")
    .replace(/\s+/g, "-");
  return `/resources/${cat}/${post?.slug || ""}`;
};

export const buildPromptUrl = (slug) => `/prompts/${slug}`;