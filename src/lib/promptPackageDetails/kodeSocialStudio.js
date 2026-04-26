// Detailed feature content for the Kode Social Studio package.
// Used by the PromptPackageDetail page when slug === "kode-social-studio".

export const kodeSocialStudioDetails = {
  hero: {
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/274503363_54e08752-890e-4091-b8e9-ce5399c71d4f.png",
    overline: "Kode Social Studio",
    headline: "A complete AI social media marketing system, built into your app",
    subheadline:
      "22 professionally engineered prompts that walk your AI through building a full social media management engine — content generation, approvals, scheduling, auto-posting, analytics, and recovery — for X/Twitter, Reddit, and LinkedIn.",
    bullets: [
      "22 sequential build prompts",
      "X/Twitter, Reddit & LinkedIn",
      "AI content + image generation",
      "Approval, scheduling & auto-posting",
      "Analytics, AI insights & audit logs",
    ],
  },

  stats: [
    { value: "22", label: "Prompts" },
    { value: "3", label: "Platforms" },
    { value: "9", label: "Data Models" },
    { value: "7", label: "Pages Built" },
  ],

  // Visual feature blocks with images
  spotlights: [
    {
      image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/af29da24e_generated_image.png",
      eyebrow: "AI Content Engine",
      title: "Platform-specific content, generated for you",
      copy: "The AI engine reads your brand profile and campaign context, then generates platform-tuned content — punchy hooks for X, discussion-first posts for Reddit, authority posts for LinkedIn — with hashtags, image prompts, and CTAs.",
      points: [
        "3 variants per platform (punchy, educational, sales)",
        "Reddit-aware tone with promotion warnings",
        "LinkedIn thought-leadership formatting",
        "AI image prompt + alt text generation",
      ],
    },
    {
      image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/e26137773_generated_image.png",
      eyebrow: "Approval & Scheduling",
      title: "From draft to published — fully controlled",
      copy: "A real approval workflow with revision notes, a posting schedule system, and an auto-poster that processes due posts every few minutes. Lock-and-process logic, retry handling, and platform-specific publishing for X threads, Reddit subreddits, and LinkedIn organizations.",
      points: [
        "Draft → Needs Review → Approved → Scheduled",
        "Calendar with day/week/month views",
        "Auto-fill calendar from campaign settings",
        "Per-platform retry & failure recovery",
      ],
    },
    {
      image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/6445ec9c3_generated_image.png",
      eyebrow: "Analytics & AI Insights",
      title: "Know what works — and what to do next",
      copy: "Sync analytics every few hours, roll up metrics across post, campaign, and platform views, then get AI-generated insights with content ideas, posting time recommendations, and platform-specific suggestions.",
      points: [
        "Post, campaign & platform-level analytics",
        "Engagement, CTR & growth tracking",
        "AI-powered performance insights",
        "Top posts, best times, content ideas",
      ],
    },
  ],

  // The full prompt list
  prompts: [
    { num: 1, title: "Full App Scan Before Building", desc: "Scans your existing app structure, user types, design system, and integration points before writing any code — and produces a written implementation plan." },
    { num: 2, title: "Build Core Data Models", desc: "Creates 9 data models: SocialAccount, SocialCampaign, SocialPost, ScheduledPost, SocialPostAnalytics, SocialContentTemplate, PostingSchedule, SocialAutomationLog, BrandProfile." },
    { num: 3, title: "Social Media Navigation & Dashboard Shell", desc: "Builds 7 pages: Social Dashboard, Campaigns, Content Studio, Calendar, Platform Connections, Analytics, and Automation Logs — wired into your existing nav." },
    { num: 4, title: "Brand Profile & Campaign Setup", desc: "Guided brand profile flow (voice, audience, offers, banned words) and full campaign creation with goals, themes, platforms, and approval modes." },
    { num: 5, title: "Platform OAuth Connection Architecture", desc: "Secure OAuth for X/Twitter, Reddit, and LinkedIn — backend functions for start, callback, refresh, disconnect, and connection testing. Tokens never exposed to the frontend." },
    { num: 6, title: "AI Content Generation Engine", desc: "Generates platform-specific posts with 3 variants each, hashtags, CTAs, image prompts, and compliance notes — using your brand profile and campaign context." },
    { num: 7, title: "AI Image Generation Workflow", desc: "Image prompt builder + AI image generation tied to brand colors, aspect ratios, and platform-specific styles. Upload, regenerate, replace, or remove." },
    { num: 8, title: "Approval Workflow", desc: "Full draft → needs review → approved → rejected → revision flow with permission gates, status logging, and approval history." },
    { num: 9, title: "Posting Schedule System", desc: "Recurring posting times, manual scheduling, auto-fill, bulk scheduling, next-available-slot logic, and timezone-aware queueing." },
    { num: 10, title: "Auto-Posting Automation", desc: "A scheduled job that locks, validates, refreshes tokens, uploads media, publishes, and logs — with retry/backoff and per-platform failure handling." },
    { num: 11, title: "Reddit-Specific Publishing", desc: "Subreddit fields, flair, NSFW/spoiler flags, promotion warnings, AI rewrite-for-Reddit tools, and a Reddit-style preview." },
    { num: 12, title: "LinkedIn-Specific Publishing", desc: "Person vs organization author selection, image upload-first flow, LinkedIn AI rewrites (thought leadership, founder insight, educational), and previews." },
    { num: 13, title: "X/Twitter-Specific Publishing", desc: "Character limits, thread support, AI tools (rewrite shorter, turn into thread, generate hooks), and full thread preview with character/hashtag counts." },
    { num: 14, title: "Analytics Collection System", desc: "Scheduled analytics sync across all 3 platforms, normalized into universal + platform-specific metrics, with charts, filters, and rollups." },
    { num: 15, title: "AI Performance Insights", desc: "AI analyzes your published posts and recommends content ideas, posting times, hashtags, platform strategies, and campaign improvements." },
    { num: 16, title: "Content Calendar Auto-Fill", desc: "Generates and schedules a balanced content plan across a date range — educational, promotional, community, and platform-specific posts." },
    { num: 17, title: "Admin Settings & Limits", desc: "Settings page for general, platform, AI, safety, notification, and usage limit configuration. Permission-gated for admins/owners." },
    { num: 18, title: "Notifications", desc: "In-app + email notifications for connections, approvals, publishing success/failures, token expirations, and weekly summaries." },
    { num: 19, title: "Audit Logs & Compliance", desc: "Logs every important action with redaction of secrets, expandable details, retry actions, and full filter set on the Automation Logs page." },
    { num: 20, title: "Error Handling & Recovery", desc: "User-friendly error messages with action buttons (reconnect, retry, edit, reschedule) and admin recovery tools (retry queue, pause, export logs)." },
    { num: 21, title: "Final QA & Security Audit", desc: "Audits app integration, data security, OAuth, AI generation, scheduling, publishing, analytics, mobile, performance, and UX — returns bugs and fixes." },
    { num: 22, title: "Production Readiness Pass", desc: "Setup guidance, secrets checklist, empty states, onboarding checklist, safety warnings, and final visual/UX polish for launch." },
  ],

  bestFor: [
    "SaaS founders adding social tools to their app",
    "Agencies running social for multiple clients",
    "Marketing platforms needing AI content generation",
    "Operators who want one system across X, Reddit & LinkedIn",
    "Teams needing approval workflows + auto-posting",
    "Anyone tired of stitching together social tools",
  ],

  faq: [
    { q: "How do these prompts work?", a: "You run them in order inside your AI builder (Base44, Cursor, ChatGPT, Claude). Each prompt is a self-contained step that builds part of the system safely on top of your existing app." },
    { q: "Will it break my existing app?", a: "Prompt 1 is a full app scan that produces an implementation plan before any code is written. Every prompt is designed to be additive and respect your existing structure." },
    { q: "Do I need to be technical?", a: "No. The prompts handle the heavy lifting. If you can paste prompts into your AI builder, you can ship this system." },
    { q: "What's included with done-for-you setup?", a: "I'll run the prompts inside your Base44 app, configure OAuth credentials, wire the integrations, and hand you a working system." },
    { q: "Which AI tools do these work with?", a: "Any of them. Base44, ChatGPT, Claude, Cursor, Gemini — the prompts are platform-agnostic." },
    { q: "Do I need API keys?", a: "Yes — you'll need developer credentials for X/Twitter, Reddit, and LinkedIn (the prompts handle the integration code). The setup checklist walks you through it." },
    { q: "Is this a subscription?", a: "No. One-time purchase. Lifetime access. Lifetime updates." },
  ],
};