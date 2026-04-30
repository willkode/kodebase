// Prompt Packages catalog. Edit this file to add/update packages.
// Each package has a slug used in the URL: /services/prompt-packages/:slug
//
// Pricing model:
//   price          = base prompt package price (DIY install)
//   setup_addon    = additional cost for done-for-you setup (labor)
//   setup_total    = price + setup_addon (shown as "Done-for-you" total)
//
// Sale model:
//   salePercent      = % off applied to the prompt package price ONLY (not setup labor)
//   salePrice        = computed sale price for DIY
//   saleSetupTotal   = salePrice + setup_addon
//   *_label fields   = display strings

const SALE_PERCENT = 45;

const buildSale = (pkg) => {
  const salePrice = Math.round(pkg.price * (1 - SALE_PERCENT / 100) * 100) / 100;
  const saleSetupTotal = Math.round((salePrice + pkg.setup_addon) * 100) / 100;
  const fmt = (n) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;
  return {
    ...pkg,
    salePercent: SALE_PERCENT,
    salePrice,
    salePriceLabel: fmt(salePrice),
    saleSetupTotal,
    saleSetupTotalLabel: fmt(saleSetupTotal),
  };
};

const basePackages = [
  {
    slug: "kode-marketing-engine-pro",
    name: "Kode Marketing Engine Pro",
    tagline: "The complete all-in-one marketing system",
    card_image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/c6983f222_ChatGPTImageApr26202611_19_02AM.png",
    price: 250,
    priceLabel: "$250",
    setup_addon: 125,
    setup_total: 375,
    setup_total_label: "$375",
    badge: "All-in-One",
    short_description:
      "The full Kode Marketing Engine — social, email, SMS, and auto-blogging — bundled together as one complete marketing system for your app.",
    long_description:
      "Kode Marketing Engine Pro is the all-in-one bundle that combines every Kode marketing system into a single, unified package. Get social media publishing, email marketing with Resend, SMS marketing with Twilio, and an auto-blogging engine — all working together to drive growth across every channel.",
    features: [
      "Includes Kode Social Studio",
      "Includes Kode Email Engine (Resend)",
      "Includes Kode SMS Engine (Twilio)",
      "Includes Kode Blog Engine",
      "Unified marketing dashboard prompts",
      "Cross-channel campaign prompts",
      "Lifetime updates",
    ],
    best_for: [
      "Founders running full marketing stacks",
      "Agencies managing multi-channel campaigns",
      "Operators scaling content across channels",
    ],
  },
  {
    slug: "kode-social-studio",
    name: "Kode Social Studio",
    tagline: "Social media marketing system",
    card_image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/274503363_54e08752-890e-4091-b8e9-ce5399c71d4f.png",
    price: 75,
    priceLabel: "$75",
    setup_addon: 125,
    setup_total: 200,
    setup_total_label: "$200",
    badge: null,
    short_description:
      "A complete prompt system for building a social media marketing engine inside your app — content generation, scheduling, and publishing.",
    long_description:
      "Kode Social Studio gives you the prompts to build a full social media management system: content generation, platform-specific formatting, hashtag and CTA generation, scheduling logic, and publishing workflows.",
    features: [
      "AI post generation prompts",
      "Platform-specific formatting prompts",
      "Hashtag & CTA prompts",
      "Scheduling & calendar prompts",
      "Publishing workflow prompts",
      "Lifetime updates",
    ],
    best_for: [
      "Builders adding social tools to their apps",
      "Agencies running social for clients",
      "Solo creators automating content",
    ],
  },
  {
    slug: "kode-email-engine",
    name: "Kode Email Engine",
    tagline: "Email marketing system using Resend",
    card_image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/f964a639a_ChatGPTImageApr26202610_56_15AM.png",
    price: 75,
    priceLabel: "$75",
    setup_addon: 125,
    setup_total: 200,
    setup_total_label: "$200",
    badge: null,
    short_description:
      "Prompts to build a full email marketing engine in your app using Resend — campaigns, sequences, templates, and analytics.",
    long_description:
      "Kode Email Engine gives you the prompts to build a complete email marketing system powered by Resend. Includes campaign creation, drip sequences, transactional templates, list management, and engagement tracking.",
    features: [
      "Resend integration prompts",
      "Campaign & sequence prompts",
      "Email template prompts",
      "List & segment management prompts",
      "Analytics & deliverability prompts",
      "Lifetime updates",
    ],
    best_for: [
      "SaaS builders running lifecycle email",
      "Newsletter operators",
      "Agencies sending campaigns for clients",
    ],
  },
  {
    slug: "kode-sms-engine",
    name: "Kode SMS Engine",
    tagline: "SMS marketing system using Twilio",
    card_image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/29f7f8844_ChatGPTImageApr26202611_09_13AM.png",
    price: 75,
    priceLabel: "$75",
    setup_addon: 125,
    setup_total: 200,
    setup_total_label: "$200",
    badge: null,
    short_description:
      "Prompts to build a complete SMS marketing system in your app using Twilio — campaigns, two-way messaging, and compliance.",
    long_description:
      "Kode SMS Engine gives you the prompts to build a full SMS marketing engine powered by Twilio. Includes campaign sending, two-way messaging, opt-in/opt-out flows, scheduling, and compliance handling.",
    features: [
      "Twilio integration prompts",
      "Campaign & broadcast prompts",
      "Two-way messaging prompts",
      "Opt-in / opt-out & compliance prompts",
      "Scheduling & automation prompts",
      "Lifetime updates",
    ],
    best_for: [
      "Local businesses using SMS for offers",
      "SaaS builders adding text alerts",
      "Coaches & service providers running promos",
    ],
  },
  {
    slug: "kode-blog-engine",
    name: "Kode Blog Engine",
    tagline: "Auto blogging system",
    card_image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/0f4ac0894_ChatGPTImageApr26202611_25_35AM.png",
    price: 75,
    priceLabel: "$75",
    setup_addon: 125,
    setup_total: 200,
    setup_total_label: "$200",
    badge: null,
    short_description:
      "Prompts to build an auto-blogging system in your app — AI-generated posts, SEO optimization, scheduling, and publishing.",
    long_description:
      "Kode Blog Engine gives you the prompts to build a complete auto-blogging system: AI-generated long-form posts, SEO metadata, internal linking, image prompts, scheduling, and publishing workflows.",
    features: [
      "AI long-form post prompts",
      "SEO & metadata prompts",
      "Internal linking prompts",
      "Image prompt generation",
      "Scheduling & publishing prompts",
      "Lifetime updates",
    ],
    best_for: [
      "Content-driven SaaS apps",
      "Agencies producing client content",
      "SEO-focused operators",
    ],
  },
];

export const promptPackages = basePackages.map(buildSale);

export const getPromptPackageBySlug = (slug) =>
  promptPackages.find((p) => p.slug === slug) || null;