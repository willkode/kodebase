// koderenderSnapshot — Public GET endpoint that snapshots all static pages
// as a logged-out visitor would see them. Authenticated via x-koderender-secret header.

const APP_BASE_URL = 'https://kodebase.us';
const MAX_PAGES = 100;

// All known static routes extracted from App.jsx.
// Dynamic routes (with : params) are excluded.
const STATIC_ROUTES = [
  '/',
  '/services',
  '/services/kode-sessions',
  '/services/er-service',
  '/services/security-audit',
  '/services/seo-audit',
  '/services/sentinel-pro',
  '/services/hire-me',
  '/services/kodecare',
  '/services/go-to-market',
  '/services/social-media-command-center',
  '/services/prompt-packages',
  '/services/thank-you/session',
  '/services/thank-you/audit',
  '/services/thank-you/inquiry',
  '/services/thank-you/sentinel-pro',
  '/crm',
  '/crm/contacts',
  '/crm/companies',
  '/crm/leads',
  '/crm/orders',
  '/crm/interactions',
  '/crm/pipeline',
  '/crm/actions',
  '/admin/feedback',
  '/admin/prompt-packages',
  '/admin/knowledge-base',
  '/admin/agent-test',
  '/admin/newsletter',
  '/admin/newsletter-popup-preview',
  '/admin/abandoned-carts',
  '/admin/contest-submissions',
  '/admin/conversion-intelligence',
  '/admin/conversion-intelligence/pages',
  '/admin/conversion-intelligence/funnels',
  '/admin/conversion-intelligence/goals',
  '/admin/conversion-intelligence/settings',
  '/admin/conversion-intelligence/recommendations',
  '/admin/affiliates',
  '/admin/affiliates/payouts',
  '/opportunities',
  '/PromptLibrary',
  '/learn/superagent',
  '/learn/agent-skills',
  '/learn/ai-llm-guide',
  '/cart',
  '/kodeaudit',
  '/kodeaudit/tool',
  '/streams',
  '/events',
  '/contest',
  '/portfolio',
  '/premium-apps',
  '/book/onboarding',
  '/affiliate',
  '/affiliate/signup',
  '/affiliate/dashboard',
  '/Sentinel',
  '/SentinelConsole',
  '/About',
  '/Admin',
  '/AdminBlogPosts',
  '/AdminEvents',
  '/AdminMarketing',
  '/AdminSEO',
  '/AdminVideos',
  '/APILibrary',
  '/APILibraryLP',
  '/Base44er',
  '/CodeQualityReviewerLP',
  '/CodeReview',
  '/ComingSoon',
  '/Community',
  '/Contact',
  '/Dashboard',
  '/MVPMap',
  '/MVPMapper',
  '/MVPMapperLP',
  '/MVPStudioLP',
  '/MVPVault',
  '/MVPWizard',
  '/PaymentCancelled',
  '/PaymentSuccess',
  '/Projects',
  '/PromptAnalytics',
  '/PromptAnalyzer',
  '/PromptAnalyzerLP',
  '/PromptEngine',
  '/PromptGeneratorLP',
  '/PromptLabs',
  '/PromptStudio',
  '/Resources',
  '/ResourcesLP',
  '/Settings',
  '/Spaces',
  '/SpacesLP',
  '/TaskBoard',
  '/Tasks',
  '/TasksLP',
  '/TemplateImprovement',
  '/Tools',
  '/UIGenerator',
  '/UIGeneratorLP',
  '/Videos',
  '/WorkflowApp',
];

// Extract <title> from HTML string
function extractTitle(html) {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? match[1].trim() : '';
}

Deno.serve(async (req) => {
  // Only allow GET
  if (req.method !== 'GET') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  // Auth: check x-koderender-secret header
  const secret = Deno.env.get('KODERENDER_SECRET');
  if (!secret) {
    return Response.json({ error: 'KODERENDER_SECRET not configured' }, { status: 500 });
  }
  const provided = req.headers.get('x-koderender-secret');
  if (!provided || provided !== secret) {
    return Response.json({ error: 'Forbidden' }, { status: 403 });
  }

  // Check for ?paths= override
  const url = new URL(req.url);
  const pathsParam = url.searchParams.get('paths');
  let routes;
  if (pathsParam) {
    routes = pathsParam.split(',').map(p => p.trim()).filter(Boolean);
  } else {
    routes = [...STATIC_ROUTES];
  }

  // Cap at MAX_PAGES
  const truncated = routes.length > MAX_PAGES;
  if (truncated) {
    routes = routes.slice(0, MAX_PAGES);
  }

  // Fetch each route in parallel (batches of 10 to avoid overwhelming)
  const pages = [];
  const BATCH_SIZE = 10;

  for (let i = 0; i < routes.length; i += BATCH_SIZE) {
    const batch = routes.slice(i, i + BATCH_SIZE);
    const results = await Promise.allSettled(
      batch.map(async (path) => {
        const pageUrl = `${APP_BASE_URL}${path}`;
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 15000);
        try {
          const res = await fetch(pageUrl, {
            headers: {
              'User-Agent': 'KodeRender/1.0',
              'Accept': 'text/html',
            },
            redirect: 'follow',
            signal: controller.signal,
          });
          clearTimeout(timeout);
          const html = await res.text();
          return {
            path,
            title: extractTitle(html),
            html,
          };
        } catch (err) {
          clearTimeout(timeout);
          return {
            path,
            title: '',
            html: '',
            error: err.message,
          };
        }
      })
    );

    for (const r of results) {
      if (r.status === 'fulfilled') {
        pages.push(r.value);
      }
    }
  }

  const response = {
    generated_at: new Date().toISOString(),
    base_url: APP_BASE_URL,
    pages,
  };

  if (truncated) {
    response.truncated = true;
  }

  return Response.json(response);
});