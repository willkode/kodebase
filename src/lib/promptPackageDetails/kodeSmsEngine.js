// Detailed feature content for the Kode SMS Engine package.
// Used by the PromptPackageDetail page when slug === "kode-sms-engine".

export const kodeSmsEngineDetails = {
  hero: {
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/29f7f8844_ChatGPTImageApr26202611_09_13AM.png",
    overline: "Kode SMS Engine",
    headline: "A complete AI SMS marketing system, powered by Twilio",
    subheadline:
      "22 professionally engineered prompts that walk your AI through building a full SMS marketing engine — contacts, consent, AI campaigns, sequences, scheduling, Twilio webhooks, inbound replies, link tracking, and analytics — all powered by Twilio.",
    bullets: [
      "22 sequential build prompts",
      "Twilio Messaging Service ready",
      "AI campaigns + drip sequences",
      "STOP/START/HELP handled correctly",
      "Inbound inbox, link tracking & analytics",
    ],
  },

  stats: [
    { value: "22", label: "Prompts" },
    { value: "16", label: "Data Models" },
    { value: "13", label: "Pages Built" },
    { value: "1", label: "Twilio Powered" },
  ],

  // Visual feature blocks with images
  spotlights: [
    {
      image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/bd019da25_generated_image.png",
      eyebrow: "AI SMS Generation",
      title: "Compliant SMS messages, generated for you",
      copy: "The AI engine reads your brand profile, campaign goal, audience, and offer, then generates short, clear SMS messages with one strong CTA. It estimates character count, SMS segments, GSM/Unicode risk, and flags spam-risk language and missing opt-out text before you send.",
      points: [
        "Multiple message variants per campaign",
        "Tones: direct, friendly, urgent (compliant), pro",
        "Character + SMS segment counter",
        "Spam-risk & compliance warnings",
      ],
    },
    {
      image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/799c183cd_generated_image.png",
      eyebrow: "Inbound Inbox & Compliance",
      title: "STOP, START, HELP — handled the right way",
      copy: "A full Twilio inbound webhook receiver detects opt-out, opt-in, and help keywords automatically, suppresses contacts, exits sequences, and stores normal replies in an inbox. Consent, double opt-in, and quiet hours are enforced before every send.",
      points: [
        "STOP / STOPALL / UNSUBSCRIBE auto-handled",
        "Double opt-in flow for new subscribers",
        "Suppression list always excluded from sends",
        "Quiet hours, rate limits & per-contact caps",
      ],
    },
    {
      image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/3b6d3ffce_generated_image.png",
      eyebrow: "Analytics & Link Tracking",
      title: "Real delivery data, captured from Twilio callbacks",
      copy: "A full Twilio status callback receiver captures queued, sent, delivered, undelivered, and failed events. Branded short links track every click. Rolled up into campaign, sequence, contact, and link analytics with AI-powered insights.",
      points: [
        "Twilio status callbacks captured locally",
        "Short link click tracking per send",
        "Campaign, sequence & contact analytics",
        "AI insights with next-step recommendations",
      ],
    },
  ],

  // The full prompt list
  prompts: [
    { num: 1, title: "Full App Scan Before Building", desc: "Scans your existing app — pages, data models, permissions, integrations, billing, design system — and produces a written implementation plan before writing any code." },
    { num: 2, title: "Build Core SMS Marketing Data Models", desc: "Creates 16 data models: SMSSettings, SMSContact, SMSList, SMSSegment, SMSCampaign, SMSTemplate, SMSSequence, SMSSequenceStep, SMSSequenceEnrollment, SMSSend, SMSEvent, SMSInboundMessage, SMSSuppression, SMSLink, SMSLinkClick, SMSAutomationLog." },
    { num: 3, title: "Build SMS Marketing UI Shell", desc: "Builds 13 pages: SMS Dashboard, Contacts, Lists, Segments, Campaigns, SMS Studio, Calendar, Automations, Inbox, Analytics, Twilio Settings, Suppression / Opt-Out List, and SMS Logs." },
    { num: 4, title: "Twilio Settings & Messaging Service Setup", desc: "Connection status, sending identity, Messaging Service checklist, webhook URLs, compliance defaults, and rate limits — with credentials stored only as backend secrets." },
    { num: 5, title: "SMS Contact Management, Importing, Tags, Lists", desc: "Full contact table with filters, add/edit forms, E.164 normalization, CSV import with column mapping, tags, lists, and contact profile with full SMS history and timeline." },
    { num: 6, title: "Consent, Double Opt-In, Opt-Out & Suppression", desc: "Consent tracking, double opt-in flow, STOP/HELP/START detection, automatic suppression, and pre-send checks that exclude opted-out, suppressed, invalid, and no-consent contacts." },
    { num: 7, title: "SMS Segments & Audience Targeting", desc: "Visual segment builder with 20+ rule types (tags, lists, source, country code, clicks, replies, dates, custom fields). Preview count with excluded contact reasons." },
    { num: 8, title: "AI SMS Content Generation Engine", desc: "Generates campaign name, multiple message variants, CTA, optional short link suggestion, character/segment counts, and compliance + spam-risk notes — across 16+ campaign types." },
    { num: 9, title: "SMS Builder, Templates & Short Links", desc: "Campaign editor, phone-style preview, character/segment counter, personalization with fallbacks, short link generator, default template library, and test send." },
    { num: 10, title: "Approval Workflow", desc: "Draft → needs review → approved → rejected → revision flow with permission gates, approval queue, badges, notes, and full audit logging." },
    { num: 11, title: "Campaign Scheduling & Auto-Send", desc: "Schedule, cancel, reschedule, and a processor that runs every 5 minutes. Suppression-aware, rate-limited, quiet-hours-aware, with retry logic and per-recipient SMSSend records." },
    { num: 12, title: "Automated SMS Sequences", desc: "Welcome, appointment reminders, lead nurture, trial conversion, reactivation, winback, post-purchase, review requests. Trigger types, step delays, conditions, exit rules, and a step processor." },
    { num: 13, title: "Twilio Delivery Status Callback", desc: "Captures queued, accepted, sent, delivered, undelivered, failed events. Idempotent, signature-verified, with auto-suppression on repeated failures and rollups into analytics." },
    { num: 14, title: "Inbound SMS Webhook & Reply Inbox", desc: "Receives inbound messages, detects intent (opt-out, opt-in, help, question, reply), updates contact status, exits sequences on STOP, and stores conversations in a filterable inbox." },
    { num: 15, title: "Link Tracking & Click Analytics", desc: "Branded short links tied to campaigns, sequences, sends, and contacts. Records clicks safely (signed tracking tokens, hashed IPs) and rolls up into top-clicked-links analytics." },
    { num: 16, title: "SMS Analytics Dashboard", desc: "Overview metrics, campaign analytics, sequence step performance, contact analytics, link analytics, and inbound reply analytics — with charts for sends/delivered/failed/clicks/replies over time." },
    { num: 17, title: "AI SMS Performance Insights", desc: "AI analyzes your campaigns and recommends best CTAs, send times, message length, audience segments, list hygiene actions, opt-out warnings, and next campaign ideas." },
    { num: 18, title: "Signup Forms & SMS Lead Capture", desc: "Public signup forms with consent fields, optional double opt-in via Twilio, tag/list assignment, and welcome sequence trigger." },
    { num: 19, title: "Admin Controls, Limits & Safety", desc: "Feature toggles, sending safety rules, usage limits (per hour/day/contact), notification preferences, and granular permission controls for every SMS action." },
    { num: 20, title: "Error Handling & Recovery", desc: "User-friendly errors with action buttons (Configure Twilio, Send Test, Retry, View Logs) and admin recovery tools (retry, pause, reprocess webhooks, suppress, export logs)." },
    { num: 21, title: "Final QA & Security Audit", desc: "Audits app integration, data security, Twilio config, contacts, consent, segments, AI generation, templates, approval, scheduling, sending, sequences, webhooks, link tracking, analytics, compliance, mobile, and performance." },
    { num: 22, title: "Production Readiness Pass", desc: "Setup guidance, Twilio environment variable checklist, empty states, first-run checklist, safety warnings, and final visual/UX polish for launch." },
  ],

  bestFor: [
    "SaaS founders running lifecycle SMS",
    "Agencies sending SMS campaigns for clients",
    "Local businesses with appointment reminders",
    "Ecommerce running flash sales and reactivation",
    "Course creators and coaches with engaged lists",
    "Anyone who needs Twilio-powered SMS inside their app",
  ],

  faq: [
    { q: "How do these prompts work?", a: "You run them in order inside your AI builder (Base44, Cursor, ChatGPT, Claude). Each prompt is a self-contained step that builds part of the system safely on top of your existing app." },
    { q: "Will it break my existing app?", a: "Prompt 1 is a full app scan that produces an implementation plan before any code is written. Every prompt is designed to be additive and respect your existing pages, data models, and permissions." },
    { q: "Do I need a Twilio account?", a: "Yes — the system uses Twilio for sending, inbound replies, and delivery callbacks. You'll need a Twilio Account SID, Auth Token (or API Key/Secret), and a Messaging Service SID. The setup checklist walks you through it." },
    { q: "Are my Twilio credentials safe?", a: "Yes. The prompts enforce backend-only credential usage — the Account SID, Auth Token, and webhook secrets are stored as environment variables and never exposed to the frontend or logged." },
    { q: "How is compliance handled?", a: "STOP/STOPALL/UNSUBSCRIBE/CANCEL/END/QUIT are auto-detected and suppress the contact. HELP responses, opt-in keywords (START/YES/UNSTOP), double opt-in, quiet hours, and per-contact rate limits are all built in." },
    { q: "Do I need to be technical?", a: "No. The prompts handle the heavy lifting. If you can paste prompts into your AI builder and add Twilio credentials as secrets, you can ship this system." },
    { q: "What's included with done-for-you setup?", a: "I'll run the prompts inside your Base44 app, configure your Twilio credentials, set up the inbound and status callback webhooks, and hand you a working SMS marketing system." },
    { q: "Which AI tools do these work with?", a: "Any of them. Base44, ChatGPT, Claude, Cursor, Gemini — the prompts are platform-agnostic." },
    { q: "Is this a subscription?", a: "No. One-time purchase. Lifetime access. Lifetime updates." },
  ],
};