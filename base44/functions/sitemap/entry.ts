import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

// Dynamic sitemap.xml generator for kodebase.us.
// Combines hardcoded public/static routes + all published BlogPosts.
// Returns proper XML so it can be served as the live sitemap.

const SITE_URL = 'https://kodebase.us';

// All public, indexable static routes. Excludes: admin, crm, dashboard,
// settings, auth-gated tools, payment thank-you/cancel pages, internal pages.
const STATIC_ROUTES = [
  // Core
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/About', priority: '0.8', changefreq: 'monthly' },
  { path: '/Community', priority: '0.7', changefreq: 'weekly' },
  { path: '/Contact', priority: '0.6', changefreq: 'monthly' },

  // Content hubs
  { path: '/Resources', priority: '0.9', changefreq: 'daily' },
  { path: '/Videos', priority: '0.8', changefreq: 'weekly' },
  { path: '/streams', priority: '0.7', changefreq: 'weekly' },
  { path: '/events', priority: '0.7', changefreq: 'weekly' },
  { path: '/portfolio', priority: '0.7', changefreq: 'monthly' },
  { path: '/gallery', priority: '0.6', changefreq: 'monthly' },
  { path: '/contest', priority: '0.6', changefreq: 'weekly' },

  // Tools (free, public)
  { path: '/Tools', priority: '0.9', changefreq: 'weekly' },
  { path: '/MVPMapper', priority: '0.8', changefreq: 'monthly' },
  { path: '/CodeReview', priority: '0.8', changefreq: 'monthly' },
  { path: '/PromptAnalyzer', priority: '0.8', changefreq: 'monthly' },
  { path: '/PromptEngine', priority: '0.8', changefreq: 'monthly' },
  { path: '/APILibrary', priority: '0.8', changefreq: 'monthly' },
  { path: '/Sentinel', priority: '0.7', changefreq: 'monthly' },
  { path: '/kodeaudit', priority: '0.8', changefreq: 'monthly' },

  // Tool LPs
  { path: '/MVPMapperLP', priority: '0.6', changefreq: 'monthly' },
  { path: '/PromptAnalyzerLP', priority: '0.6', changefreq: 'monthly' },
  { path: '/PromptGeneratorLP', priority: '0.6', changefreq: 'monthly' },
  { path: '/APILibraryLP', priority: '0.6', changefreq: 'monthly' },
  { path: '/CodeQualityReviewerLP', priority: '0.6', changefreq: 'monthly' },
  { path: '/MVPStudioLP', priority: '0.6', changefreq: 'monthly' },
  { path: '/UIGeneratorLP', priority: '0.6', changefreq: 'monthly' },
  { path: '/TasksLP', priority: '0.6', changefreq: 'monthly' },
  { path: '/SpacesLP', priority: '0.6', changefreq: 'monthly' },
  { path: '/ResourcesLP', priority: '0.6', changefreq: 'monthly' },

  // Learn
  { path: '/learn/superagent', priority: '0.7', changefreq: 'monthly' },
  { path: '/learn/agent-skills', priority: '0.7', changefreq: 'monthly' },
  { path: '/learn/ai-llm-guide', priority: '0.7', changefreq: 'monthly' },

  // Prompt library
  { path: '/PromptLibrary', priority: '0.9', changefreq: 'weekly' },

  // Services
  { path: '/services', priority: '0.9', changefreq: 'monthly' },
  { path: '/services/kode-sessions', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/er-service', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/security-audit', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/seo-audit', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/sentinel-pro', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/kodecare', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/hire-me', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/go-to-market', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/social-media-command-center', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/prompt-packages', priority: '0.8', changefreq: 'monthly' },

  // Products
  { path: '/premium-apps', priority: '0.8', changefreq: 'monthly' },
  { path: '/pro-membership', priority: '0.9', changefreq: 'weekly' },
  { path: '/learn/ai-llm-guide', priority: '0.7', changefreq: 'monthly' },

  // Affiliate
  { path: '/affiliate', priority: '0.6', changefreq: 'monthly' },
  { path: '/affiliate/signup', priority: '0.6', changefreq: 'monthly' },

  // Booking
  { path: '/book/onboarding', priority: '0.6', changefreq: 'monthly' },

  // Legal
  { path: '/privacy', priority: '0.4', changefreq: 'yearly' },
  { path: '/terms', priority: '0.4', changefreq: 'yearly' },
  { path: '/cookies', priority: '0.4', changefreq: 'yearly' },
];

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildBlogPostUrl(post) {
  const cat = (post.categories?.[0] || 'guides')
    .toLowerCase()
    .replace(/\s+&\s+/g, '-and-')
    .replace(/\s+/g, '-');
  return `/resources/${cat}/${post.slug}`;
}

function buildPromptUrl(prompt) {
  return `/prompts/${prompt.slug}`;
}

function buildUrlEntry(loc, lastmod, changefreq, priority) {
  return `  <url>
    <loc>${escapeXml(SITE_URL + loc)}</loc>${lastmod ? `
    <lastmod>${escapeXml(lastmod)}</lastmod>` : ''}${changefreq ? `
    <changefreq>${changefreq}</changefreq>` : ''}${priority ? `
    <priority>${priority}</priority>` : ''}
  </url>`;
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const url = new URL(req.url);
    const wantsJson = url.searchParams.get('format') === 'json';

    // Pull dynamic content via service role (sitemap is public).
    const [blogPosts, prompts] = await Promise.all([
      base44.asServiceRole.entities.BlogPost.filter(
        { status: 'published' }, '-updated_date', 1000
      ).catch(() => []),
      base44.asServiceRole.entities.APIPrompt.list('-updated_date', 1000).catch(() => []),
    ]);

    const entries = [];

    // Static routes
    for (const r of STATIC_ROUTES) {
      entries.push({
        loc: r.path,
        lastmod: new Date().toISOString().split('T')[0],
        changefreq: r.changefreq,
        priority: r.priority,
      });
    }

    // Blog posts
    for (const p of blogPosts || []) {
      if (!p.slug) continue;
      entries.push({
        loc: buildBlogPostUrl(p),
        lastmod: (p.updated_date || p.created_date || '').split('T')[0] || undefined,
        changefreq: 'monthly',
        priority: '0.7',
      });
    }

    // API/Prompt library entries
    for (const p of prompts || []) {
      if (!p.slug) continue;
      entries.push({
        loc: buildPromptUrl(p),
        lastmod: (p.updated_date || p.created_date || '').split('T')[0] || undefined,
        changefreq: 'monthly',
        priority: '0.6',
      });
    }

    // Optional JSON output (used by the audit/automation)
    if (wantsJson) {
      return Response.json({
        count: entries.length,
        urls: entries.map(e => SITE_URL + e.loc),
        generated_at: new Date().toISOString(),
      });
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(e => buildUrlEntry(e.loc, e.lastmod, e.changefreq, e.priority)).join('\n')}
</urlset>`;

    return new Response(xml, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (error) {
    console.error('sitemap error:', error.message);
    return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>`, {
      status: 200,
      headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    });
  }
});