import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only: crawls major content entities and uses AI to generate a
// structured knowledge base of articles describing what's on the website.
// Replaces previous KB articles on each run (grouped by generation_batch_id).

const ENTITY_SOURCES = [
  { name: 'BlogPost', category: 'Learn — Blog', limit: 200, fields: ['title', 'slug', 'excerpt', 'categories', 'tags', 'status'] },
  { name: 'Video', category: 'Learn — Videos', limit: 200, fields: ['title', 'category', 'tags', 'youtube_url', 'status'] },
  { name: 'Event', category: 'Events', limit: 100, fields: ['title', 'subtitle', 'date', 'time', 'location', 'type', 'status'] },
  { name: 'APIPrompt', category: 'Tools — API Library', limit: 200, fields: ['title', 'description', 'category', 'tags', 'is_featured'] },
  { name: 'PromptTemplate', category: 'Tools — Prompt Library', limit: 200, fields: ['title', 'slug', 'description', 'category', 'tags', 'status'] },
  { name: 'PageSEO', category: 'Site Pages', limit: 200, fields: ['page_name', 'title', 'description'] },
];

// Hardcoded service catalog — services live in code (pages/services/*), not entities,
// so we document them here so the KB has dedicated, detailed articles for each.
const SERVICES = [
  {
    name: 'Kode Sessions',
    slug: 'kode-sessions',
    path: '/services/kode-sessions',
    tagline: '1-on-1 expert sessions with Will Kode.',
    description: 'Live, focused 1-on-1 working sessions for Base44 / vibe-coding builders. Get unstuck on architecture, prompts, code review, deployment, security, or any Base44 question. Session packages are sold as one-time purchases and scheduled after checkout.',
    bestFor: ['Builders stuck on a specific problem', 'Architecture or prompt review', 'Hands-on guidance from a 30-year developer'],
    deliverables: ['Live screen-shared working session', 'Action items & follow-up notes', 'Optional recording'],
  },
  {
    name: 'ER Service',
    slug: 'er-service',
    path: '/services/er-service',
    tagline: 'Emergency app repair for broken or stuck Base44 apps.',
    description: 'Fast-turnaround emergency repair when your app is broken, stuck, or behaving badly. Diagnose the issue, fix it, and document what happened so it doesn\'t recur. Best when something is on fire and you need an experienced developer in immediately.',
    bestFor: ['Broken builds / errors blocking launch', 'Production bugs or regressions', 'Apps stuck mid-feature with no clear path forward'],
    deliverables: ['Diagnosis of root cause', 'Working fix shipped to your app', 'Notes on what was changed and why'],
  },
  {
    name: 'Security Audit + Fix',
    slug: 'security-audit',
    path: '/services/security-audit',
    tagline: 'Full security review of your Base44 app, with fixes applied.',
    description: 'Comprehensive security audit covering RLS rules, role logic, exposed entities, backend functions, secrets handling, and common Base44 misconfigurations. Includes the fixes — not just a report. Pairs well with KodeAudit (the free auditing tool) and Sentinel (ongoing monitoring).',
    bestFor: ['Apps about to launch publicly', 'Apps storing user / customer data', 'Builders who want a professional second set of eyes on security'],
    deliverables: ['Written audit report with severity ratings', 'Fixes applied directly in your app', 'Recommendations for ongoing monitoring (Sentinel / Sentinel Pro)'],
  },
  {
    name: 'Sentinel Pro',
    slug: 'sentinel-pro',
    path: '/services/sentinel-pro',
    tagline: 'Premium monitoring service built on top of Sentinel.',
    description: 'Managed, premium tier of the Sentinel security monitoring system. Includes white-glove setup, monitored apps, real-time event alerts, sensitive-target watching, and ongoing tuning. Sentinel Pro is the done-for-you version of the free Sentinel tool.',
    bestFor: ['Apps in production with real users', 'Builders who can\'t self-manage security alerting', 'Multi-app portfolios that need centralized monitoring'],
    deliverables: ['Sentinel installed & configured in your app(s)', 'Email/webhook alerts wired up', 'Ongoing monitoring and review'],
  },
  {
    name: 'KodeCare',
    slug: 'kodecare',
    path: '/services/kodecare',
    tagline: 'Ongoing monthly support retainer for your Base44 app.',
    description: 'Recurring monthly retainer that covers small fixes, tweaks, feature additions, and priority access to Will. KodeCare is for builders who want a developer on call without committing to a full custom project. Capacity is limited.',
    bestFor: ['Active apps that need regular small changes', 'Founders who want a long-term technical partner', 'Builders who don\'t want to scope every fix individually'],
    deliverables: ['Monthly hours/credits', 'Priority response on requests', 'Continuity across months — Will already knows your app'],
  },
  {
    name: 'Hire Me',
    slug: 'hire-me',
    path: '/services/hire-me',
    tagline: 'Custom project work — Will builds it for you.',
    description: 'Full custom builds where Will Kode designs and ships the project for you. Used for larger MVPs, full apps, custom integrations, or anything outside the scope of an ER fix or session. Inquiry-based — scope and price discussed before kickoff.',
    bestFor: ['Founders who want their app fully built', 'Complex integrations or custom backends', 'Projects that need senior-level architecture'],
    deliverables: ['Scoped project plan', 'Fully built and shipped app/feature', 'Handoff documentation'],
  },
  {
    name: 'Go To Market',
    slug: 'go-to-market',
    path: '/services/go-to-market',
    tagline: 'Build your audience the right way before and after launch.',
    description: 'Go-to-market strategy and execution help — combining 16+ years of marketing experience with technical execution. Covers positioning, audience-building, content systems, and launch strategy for your app or product.',
    bestFor: ['Pre-launch founders with no audience yet', 'Apps that work but aren\'t getting users', 'Builders who want a marketing system, not random posting'],
    deliverables: ['Positioning & audience plan', 'Content system setup', 'Launch playbook'],
  },
  {
    name: 'Social Media Command Center',
    slug: 'social-media-command-center',
    path: '/services/social-media-command-center',
    tagline: 'AI social media system installed inside your Base44 app.',
    description: 'Full AI-powered social media operations system built directly into your Base44 app — generation, approval, scheduling, and publishing across platforms. Includes the Kode Social Studio prompt package wired up for live use, with done-for-you setup available.',
    bestFor: ['Founders who post inconsistently', 'Teams that want approval workflows for AI content', 'Apps that need a real social system, not another tool'],
    deliverables: ['Entities, pages, prompts installed in your app', 'Generation → approval → schedule → publish flow', 'Optional connected accounts (LinkedIn, X, etc.)'],
  },
  {
    name: 'Prompt Packages',
    slug: 'prompt-packages',
    path: '/services/prompt-packages',
    tagline: 'Pro-grade prompt libraries for builders.',
    description: 'Curated, copyrighted prompt bundles for specific business systems — marketing engines, social studios, email/SMS engines, blog engines, and more. Sold as one-time DIY purchases or with optional done-for-you setup where Will installs the system into your Base44 app. Personal-use license, no reselling/repackaging.',
    bestFor: ['Builders who want a real prompt-driven system', 'Founders who don\'t want to reinvent prompts from scratch', 'Anyone shipping AI-driven features in a Base44 app'],
    deliverables: ['Full prompt package (PDF + usable prompts)', 'Lifetime updates as prompts improve', 'Optional done-for-you install package'],
  },
];

function slugify(s) {
  return (s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || `kb-${Date.now()}`;
}

function summarizeRecord(rec, fields) {
  const out = {};
  for (const f of fields) {
    if (rec[f] !== undefined && rec[f] !== null && rec[f] !== '') {
      out[f] = Array.isArray(rec[f]) ? rec[f].slice(0, 6) : String(rec[f]).slice(0, 300);
    }
  }
  return out;
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Forbidden: admin only' }, { status: 403 });
    }

    const batchId = `kb-${Date.now()}`;
    const created = [];
    const errors = [];

    // Static "About the Site" article from PageSEO + known site structure.
    try {
      const seoRecords = await base44.asServiceRole.entities.PageSEO.list('-updated_date', 200).catch(() => []);
      const sitePages = (seoRecords || []).map(r => summarizeRecord(r, ['page_name', 'title', 'description']));

      const overviewPrompt = `You are documenting the KodeBase website (kodebase.us) for an internal admin knowledge base.
Below is a list of pages with their SEO titles and descriptions.
Write a clear, well-structured Markdown article titled "Site Overview" that:
- Explains what KodeBase is in 2-3 sentences (a platform by Will Kode for vibe coders / AI builders, with tools, services, content, and a CRM/affiliate program).
- Groups pages into sections: Public (Home, About, Community, Portfolio), Learn (Blog, Videos, Events, Streams, Prompt Library), Tools (MVP Mapper, Code Review, Prompt Analyzer, Prompt Engine, API Library, Sentinel, KodeAudit), Services (Kode Sessions, ER Service, Security Audit, Sentinel Pro, KodeCare, Hire Me, Go To Market, Prompt Packages, Social Media Command Center), Admin (CRM, Opportunities, Affiliates, Feedback, Knowledge Base), Affiliate program.
- Uses ## headings per section and bullet lists for individual pages.
- Mentions key purpose of each page in one short line when known.
Site pages JSON: ${JSON.stringify(sitePages).slice(0, 12000)}`;

      const overview = await base44.asServiceRole.integrations.Core.InvokeLLM({ prompt: overviewPrompt });
      const article = await base44.asServiceRole.entities.KnowledgeBaseArticle.create({
        title: 'Site Overview',
        slug: slugify('site-overview'),
        category: 'Overview',
        summary: 'High-level map of every public, learning, tool, service, and admin area on KodeBase.',
        content: overview,
        source_entities: ['PageSEO'],
        source_count: sitePages.length,
        tags: ['overview', 'sitemap'],
        generation_batch_id: batchId,
      });
      created.push({ id: article.id, title: article.title });
    } catch (e) {
      errors.push({ source: 'overview', error: e.message });
    }

    // Services overview article (one article summarizing all services).
    try {
      const servicesPrompt = `You are documenting the KodeBase services catalog for an internal admin knowledge base.
Write a clear Markdown article titled "Services Overview" that:
- Opens with 2-3 sentences explaining that KodeBase offers a range of services from quick 1-on-1 sessions all the way to full custom builds, plus prompt packages and managed monitoring.
- Adds a "## Services" section with one bullet per service: \`- **Service Name** (path) — tagline\`.
- Adds a "## When to choose what" section that helps an admin quickly route a customer to the right service (e.g. "App is on fire → ER Service", "Want long-term help → KodeCare", "Pre-launch with no audience → Go To Market", etc.).
- Be factual and admin-focused. No marketing fluff.

Services JSON: ${JSON.stringify(SERVICES.map(s => ({ name: s.name, path: s.path, tagline: s.tagline }))).slice(0, 10000)}`;

      const servicesOverview = await base44.asServiceRole.integrations.Core.InvokeLLM({ prompt: servicesPrompt });
      const article = await base44.asServiceRole.entities.KnowledgeBaseArticle.create({
        title: 'Services Overview',
        slug: slugify('services-overview'),
        category: 'Services',
        summary: 'Catalog of every KodeBase service with quick routing guidance for admins.',
        content: servicesOverview,
        source_entities: ['Services (hardcoded)'],
        source_count: SERVICES.length,
        tags: ['services', 'overview'],
        generation_batch_id: batchId,
      });
      created.push({ id: article.id, title: article.title, source: 'Services', count: SERVICES.length });
    } catch (e) {
      errors.push({ source: 'services-overview', error: e.message });
    }

    // Per-service detail articles.
    for (const svc of SERVICES) {
      try {
        const prompt = `You are writing one section of an internal admin knowledge base for a KodeBase service page.
Service: "${svc.name}"
Page path: ${svc.path}
Tagline: ${svc.tagline}

Write a Markdown article that:
1. Starts with a "## What it is" section — 2-4 sentences describing the service in plain language (use the description below as source of truth, do not invent features).
2. Adds a "## Best for" section as a bullet list (use the provided "bestFor" items).
3. Adds a "## What's included" section as a bullet list (use the provided "deliverables" items).
4. Adds a "## How to talk about it" section with 2-3 short bullets an admin or support person could use when explaining the service to a customer.
5. Ends with a "## Page" line that links to: ${svc.path}

Be factual — only use the provided data. No marketing fluff or invented pricing.

Service data JSON: ${JSON.stringify({
          description: svc.description,
          bestFor: svc.bestFor,
          deliverables: svc.deliverables,
        })}`;

        const content = await base44.asServiceRole.integrations.Core.InvokeLLM({ prompt });

        const article = await base44.asServiceRole.entities.KnowledgeBaseArticle.create({
          title: `Service — ${svc.name}`,
          slug: slugify(`service-${svc.slug}`),
          category: 'Services',
          summary: svc.tagline,
          content,
          source_entities: ['Services (hardcoded)'],
          source_count: 1,
          tags: ['service', svc.slug],
          generation_batch_id: batchId,
        });
        created.push({ id: article.id, title: article.title, source: 'Service', slug: svc.slug });
      } catch (e) {
        errors.push({ source: `service:${svc.slug}`, error: e.message });
      }
    }

    // Per-entity articles.
    for (const src of ENTITY_SOURCES) {
      try {
        const entity = base44.asServiceRole.entities[src.name];
        if (!entity) continue;
        const records = await entity.list('-updated_date', src.limit).catch(() => []);
        if (!records || records.length === 0) continue;

        const condensed = records.map(r => summarizeRecord(r, src.fields));

        const prompt = `You are writing one section of an internal admin knowledge base for the KodeBase website.
Category: "${src.category}"
Source entity: ${src.name}
Total records: ${records.length}

Write a Markdown article that:
1. Starts with a short paragraph (2-3 sentences) explaining what this content area is for on the website.
2. Adds a "## Highlights" section with 3-6 bullet observations (themes, top categories/tags, status mix, anything notable).
3. Adds a "## Items" section listing each record with format: \`- **Title** — short description (status/category if relevant)\`. Cap the list at 50 items; if more, end with "_…and N more._".
4. Be factual — only use the provided data. No marketing fluff.

Records JSON: ${JSON.stringify(condensed).slice(0, 14000)}`;

        const content = await base44.asServiceRole.integrations.Core.InvokeLLM({ prompt });

        const article = await base44.asServiceRole.entities.KnowledgeBaseArticle.create({
          title: src.category,
          slug: slugify(src.category),
          category: src.category.split(' — ')[0],
          summary: `Auto-generated summary of all ${src.name} records (${records.length} items).`,
          content,
          source_entities: [src.name],
          source_count: records.length,
          tags: [src.name.toLowerCase()],
          generation_batch_id: batchId,
        });
        created.push({ id: article.id, title: article.title, source: src.name, count: records.length });
      } catch (e) {
        errors.push({ source: src.name, error: e.message });
      }
    }

    return Response.json({ ok: true, batch_id: batchId, created, errors });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});