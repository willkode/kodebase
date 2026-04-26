// Detailed feature content for the Kode Email Engine package.
// Used by the PromptPackageDetail page when slug === "kode-email-engine".

export const kodeEmailEngineDetails = {
  hero: {
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/f964a639a_ChatGPTImageApr26202610_56_15AM.png",
    overline: "Kode Email Engine",
    headline: "A complete AI email marketing system, powered by Resend",
    subheadline:
      "21 professionally engineered prompts that walk your AI through building a full email marketing engine — contacts, segments, AI campaigns, sequences, scheduling, webhooks, analytics, and compliance — all powered by Resend.",
    bullets: [
      "21 sequential build prompts",
      "Resend-powered sending & webhooks",
      "AI campaigns + drip sequences",
      "Approval, scheduling & auto-send",
      "Analytics, AI insights & suppression",
    ],
  },

  stats: [
    { value: "21", label: "Prompts" },
    { value: "13", label: "Data Models" },
    { value: "12", label: "Pages Built" },
    { value: "1", label: "Resend Powered" },
  ],

  // Visual feature blocks with images
  spotlights: [
    {
      image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/0ddbda07b_generated_image.png",
      eyebrow: "AI Email Generation",
      title: "Full campaigns generated for you — subject to footer",
      copy: "The AI engine reads your brand profile, campaign goal, audience, and offer, then generates everything: campaign name, subject line options, preview text, HTML body, plain text, CTA, personalization variables, and even compliance + spam-risk notes.",
      points: [
        "Subject lines with angle + risk notes",
        "HTML + plain text versions",
        "Personalization placeholders",
        "Spam-risk & compliance warnings",
      ],
    },
    {
      image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/a42f0b22f_generated_image.png",
      eyebrow: "Sequences & Auto-Send",
      title: "Drip campaigns, onboarding, and reactivation — on autopilot",
      copy: "Build welcome flows, trial conversion sequences, onboarding, reactivation, and post-purchase follow-ups. Step delays, send windows, exit conditions, and a scheduled processor that sends every few minutes — all suppression-aware.",
      points: [
        "Welcome, onboarding, reactivation flows",
        "Trigger-based or manual enrollment",
        "Exit conditions & step conditions",
        "Suppression-aware processing",
      ],
    },
    {
      image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/a7a709529_generated_image.png",
      eyebrow: "Webhooks & Analytics",
      title: "Real engagement data, stored locally — not stuck in Resend",
      copy: "A full Resend webhook receiver captures sent, delivered, opened, clicked, bounced, complained, and failed events. Stored locally, deduplicated, and rolled up into campaign, sequence, contact, and link analytics with AI-powered insights.",
      points: [
        "All Resend webhook events captured",
        "Campaign, sequence & link analytics",
        "AI insights with next-step recommendations",
        "Bounces & complaints auto-suppressed",
      ],
    },
  ],

  // The full prompt list
  prompts: [
    { num: 1, title: "Full App Scan Before Building", desc: "Scans your existing app — pages, data models, permissions, integrations, billing, design system — and produces a written implementation plan before writing any code." },
    { num: 2, title: "Build Core Email Marketing Data Models", desc: "Creates 13 data models: EmailSettings, EmailContact, EmailList, EmailSegment, EmailCampaign, EmailTemplate, EmailSequence, EmailSequenceStep, EmailSequenceEnrollment, EmailSend, EmailEvent, EmailSuppression, EmailAutomationLog." },
    { num: 3, title: "Build Email Marketing UI Shell", desc: "Builds 12 pages: Email Dashboard, Contacts, Lists, Segments, Campaigns, Email Studio, Calendar, Automations, Analytics, Resend Settings, Suppression List, and Email Logs." },
    { num: 4, title: "Resend Settings & Sending Identity", desc: "Connection status, default sender, domain & deliverability checklist (SPF/DKIM/DMARC), compliance defaults, rate & safety limits — with API key stored only as a backend secret." },
    { num: 5, title: "Contact Management, Importing, Tags, Lists", desc: "Full contact table with filters, add/edit forms, CSV import with column mapping, tags, lists, and a contact profile page with email history and timeline." },
    { num: 6, title: "Segments & Audience Targeting", desc: "Visual segment builder with 20+ rule types (tags, opens, clicks, bounce, dates, custom fields). Preview count, exclusions, and automatic suppression filtering." },
    { num: 7, title: "AI Email Content Generation Engine", desc: "Generates full campaigns: subject options with angle/risk notes, preview text, HTML body, plain text, CTA, personalization, compliance & spam-risk notes — across 18+ campaign types." },
    { num: 8, title: "Email Builder & Template System", desc: "Campaign editor, desktop/mobile/inbox previews, personalization with fallback handling, default template library, compliance footer, and test send." },
    { num: 9, title: "Approval Workflow", desc: "Draft → needs review → approved → rejected → revision flow with permission gates, approval queue, badges, notes, and full audit logging." },
    { num: 10, title: "Campaign Scheduling & Auto-Send", desc: "Schedule, cancel, reschedule, and a processor that runs every 5 minutes. Suppression-aware, rate-limited, with retry logic and per-campaign failure handling." },
    { num: 11, title: "Automated Email Sequences", desc: "Drip, onboarding, trial conversion, lead nurture, reactivation, post-purchase. Trigger types, step delays, conditions, exit rules, and a sequence step processor." },
    { num: 12, title: "Resend Webhook Receiver", desc: "Captures email.sent, delivered, opened, clicked, bounced, complained, failed events. Idempotent, signature-verified, with auto-suppression on bounces and complaints." },
    { num: 13, title: "Unsubscribe & Suppression System", desc: "Secure tokenized unsubscribe links, public unsubscribe page, manual suppression, and sending enforcement — suppressed/unsubscribed/bounced/complained always excluded." },
    { num: 14, title: "Analytics Dashboard", desc: "Overview metrics, campaign analytics, sequence step performance, contact analytics, link analytics, and charts for sends/opens/clicks/trends over time." },
    { num: 15, title: "AI Performance Insights", desc: "AI analyzes your campaigns and recommends best subject lines, send times, audience segments, list hygiene actions, reactivation strategy, and next campaign ideas." },
    { num: 16, title: "Newsletter Auto-Generation & Scheduling", desc: "Generate full newsletters from app updates, blog posts, product changes, or manual notes — multi-section, branded, with optional scheduling." },
    { num: 17, title: "Lead Magnet / Signup Form Capture", desc: "Public signup forms with consent fields, optional double opt-in via Resend, tag/list assignment, and welcome sequence trigger." },
    { num: 18, title: "Admin Controls, Limits & Safety", desc: "Feature toggles, sending safety rules, usage limits (per hour/day/month), notification preferences, and granular permission controls." },
    { num: 19, title: "Error Handling & Recovery", desc: "User-friendly error messages with action buttons (Configure Resend, Send Test, Retry, View Logs) and admin recovery tools (retry, pause, reprocess webhooks, export logs)." },
    { num: 20, title: "Final QA & Security Audit", desc: "Audits app integration, data security, Resend config, contacts, segments, AI generation, templates, approval, scheduling, sending, sequences, webhooks, analytics, compliance, mobile, and performance." },
    { num: 21, title: "Production Readiness Pass", desc: "Setup guidance, environment variable checklist, empty states, first-run checklist, safety warnings, and final visual/UX polish for launch." },
  ],

  bestFor: [
    "SaaS founders running lifecycle email",
    "Newsletter operators needing AI generation",
    "Agencies sending campaigns for clients",
    "App builders adding email marketing to their product",
    "Coaches & creators with growing lists",
    "Anyone who wants Mailchimp-level features inside their own app",
  ],

  faq: [
    { q: "How do these prompts work?", a: "You run them in order inside your AI builder (Base44, Cursor, ChatGPT, Claude). Each prompt is a self-contained step that builds part of the system safely on top of your existing app." },
    { q: "Will it break my existing app?", a: "Prompt 1 is a full app scan that produces an implementation plan before any code is written. Every prompt is designed to be additive and respect your existing pages, data models, and permissions." },
    { q: "Do I need a Resend account?", a: "Yes — the system uses Resend for sending and webhooks. You'll need a Resend API key, a verified sending domain, and webhook configured (the prompts walk you through it)." },
    { q: "Is my Resend API key safe?", a: "Yes. The prompts enforce backend-only API key usage — the key is stored as an environment secret and never exposed to the frontend or logged." },
    { q: "Do I need to be technical?", a: "No. The prompts handle the heavy lifting. If you can paste prompts into your AI builder and add a Resend API key as a secret, you can ship this system." },
    { q: "What's included with done-for-you setup?", a: "I'll run the prompts inside your Base44 app, configure your Resend credentials, set up webhooks, and hand you a working email marketing system." },
    { q: "Which AI tools do these work with?", a: "Any of them. Base44, ChatGPT, Claude, Cursor, Gemini — the prompts are platform-agnostic." },
    { q: "Is this a subscription?", a: "No. One-time purchase. Lifetime access. Lifetime updates." },
  ],
};