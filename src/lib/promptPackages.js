// Prompt Packages catalog. Edit this file to add/update packages.
// Each package has a slug used in the URL: /services/prompt-packages/:slug

export const promptPackages = [
  {
    slug: "starter-systems",
    name: "Starter Systems",
    tagline: "Foundational prompts for your first build",
    price: 49,
    priceLabel: "$49",
    badge: null,
    short_description:
      "A starter pack of professionally engineered prompts to help you scaffold and ship your first AI-powered system.",
    long_description:
      "The Starter Systems package gives you a curated set of high-grade prompts that turn vague ideas into shippable systems. Each prompt is structured, tested, and ready to drop into ChatGPT, Claude, or any AI coding assistant.",
    features: [
      "10 production-grade prompts",
      "MVP scoping & planning prompts",
      "Entity schema generation prompts",
      "Basic UI scaffolding prompts",
      "Lifetime updates",
    ],
    best_for: [
      "First-time builders",
      "Solo founders shipping an MVP",
      "Vibe coders learning structure",
    ],
  },
  {
    slug: "pro-builder",
    name: "Pro Builder",
    tagline: "Advanced prompts for serious builders",
    price: 99,
    priceLabel: "$99",
    badge: "Most Popular",
    short_description:
      "A complete prompt system for builders shipping real products — covers planning, building, reviewing, and shipping.",
    long_description:
      "Pro Builder includes everything in Starter plus advanced prompts for full-stack architecture, security reviews, complex workflows, and integrations. Built for builders who need consistency and depth across the full software lifecycle.",
    features: [
      "30+ production-grade prompts",
      "Full-stack architecture prompts",
      "Security & RLS audit prompts",
      "Integration & API prompts",
      "Code review & refactor prompts",
      "Lifetime updates",
    ],
    best_for: [
      "Indie hackers & SaaS builders",
      "Agencies delivering client work",
      "Developers shipping production apps",
    ],
  },
  {
    slug: "enterprise-stack",
    name: "Enterprise Stack",
    tagline: "Full prompt arsenal for teams & agencies",
    price: 199,
    priceLabel: "$199",
    badge: null,
    short_description:
      "The full library — everything you need to plan, build, secure, and scale serious systems with consistency across a team.",
    long_description:
      "Enterprise Stack is the complete prompt library covering the entire software lifecycle. Designed for teams, agencies, and operators who want consistent, repeatable, high-quality output from every team member using AI.",
    features: [
      "100+ production-grade prompts",
      "Everything in Pro Builder",
      "Team workflow prompts",
      "Multi-tenant architecture prompts",
      "Compliance & audit prompts",
      "Custom prompt request credits",
      "Lifetime updates",
    ],
    best_for: [
      "Agencies & dev shops",
      "Engineering teams",
      "Operators scaling AI workflows",
    ],
  },
];

export const getPromptPackageBySlug = (slug) =>
  promptPackages.find((p) => p.slug === slug) || null;