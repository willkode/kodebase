import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

// Admin-only. Analyzes content engagement signals (BlogPost views,
// PagePerformance, UserEvent activity) and asks the LLM to suggest
// 5 fresh, data-driven blog post ideas based on what KodeBase readers
// actually engage with. Returns { ideas: [...], analytics: {...} }.

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (user.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    // 1. Pull blog posts and rank by views.
    const recentPosts = await base44.asServiceRole.entities.BlogPost
      .list('-created_date', 100)
      .catch(() => []);

    const topByViews = [...recentPosts]
      .filter(p => typeof p.views === 'number' && p.views > 0)
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, 10);

    // 2. Aggregate top categories / tags weighted by views.
    const categoryScore = {};
    const tagScore = {};
    for (const p of recentPosts) {
      const w = (p.views || 0) + 1; // base weight so unviewed posts count a bit
      (p.categories || []).forEach(c => {
        if (!c) return;
        categoryScore[c] = (categoryScore[c] || 0) + w;
      });
      (p.tags || []).forEach(t => {
        if (!t) return;
        tagScore[t] = (tagScore[t] || 0) + w;
      });
    }
    const topCategories = Object.entries(categoryScore)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name, score]) => ({ name, score }));
    const topTags = Object.entries(tagScore)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 20)
      .map(([name, score]) => ({ name, score }));

    // 3. Top performing pages from PagePerformance (last 30 days if available).
    let topPages = [];
    try {
      const perf = await base44.asServiceRole.entities.PagePerformance
        .list('-created_date', 200)
        .catch(() => []);
      // Aggregate by page_path
      const pageAgg = {};
      for (const row of perf || []) {
        const key = row.page_path || row.path || row.page_name;
        if (!key) continue;
        const views = Number(row.views || row.page_views || 0);
        pageAgg[key] = (pageAgg[key] || 0) + views;
      }
      topPages = Object.entries(pageAgg)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([path, views]) => ({ path, views }));
    } catch (_e) { /* optional */ }

    // 4. UserEvent — extract popular page_paths / actions if available.
    let topEvents = [];
    try {
      const events = await base44.asServiceRole.entities.UserEvent
        .list('-created_date', 500)
        .catch(() => []);
      const evAgg = {};
      for (const ev of events || []) {
        const key = ev.event_name || ev.event_type || ev.action;
        if (!key) continue;
        evAgg[key] = (evAgg[key] || 0) + 1;
      }
      topEvents = Object.entries(evAgg)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8)
        .map(([name, count]) => ({ name, count }));
    } catch (_e) { /* optional */ }

    // 5. Build the analytics summary that goes into the prompt.
    const analyticsSummary = {
      top_posts_by_views: topByViews.map(p => ({
        title: p.title,
        views: p.views,
        categories: p.categories || [],
        tags: p.tags || [],
      })),
      top_categories: topCategories,
      top_tags: topTags,
      top_pages: topPages,
      top_events: topEvents,
      total_posts: recentPosts.length,
    };

    const recentTitles = recentPosts.map(p => p.title).filter(Boolean);

    // 6. Ask the LLM for 5 fresh, data-driven Base44 ideas.
    const prompt = `You are a senior content strategist for KodeBase — a Base44-focused platform that teaches "vibe coding": building full-stack apps fast with AI on Base44, hosted by Will Kode (a 30-year developer and Base44 expert).

Your job: suggest 5 fresh blog post ideas that are LIKELY TO PERFORM WELL based on the real engagement data below.

=== ENGAGEMENT DATA ===

TOP PERFORMING POSTS (by views):
${analyticsSummary.top_posts_by_views.length > 0
  ? analyticsSummary.top_posts_by_views.map(p => `- "${p.title}" — ${p.views} views — categories: ${p.categories.join(', ')} — tags: ${p.tags.slice(0, 5).join(', ')}`).join('\n')
  : '(no view data yet)'}

TOP CATEGORIES (weighted by reader engagement):
${analyticsSummary.top_categories.length > 0
  ? analyticsSummary.top_categories.map(c => `- ${c.name} (score: ${c.score})`).join('\n')
  : '(none)'}

TOP TAGS (weighted by reader engagement):
${analyticsSummary.top_tags.length > 0
  ? analyticsSummary.top_tags.map(t => `- ${t.name} (score: ${t.score})`).join('\n')
  : '(none)'}

TOP PAGES (by site traffic):
${analyticsSummary.top_pages.length > 0
  ? analyticsSummary.top_pages.map(p => `- ${p.path} (${p.views} views)`).join('\n')
  : '(no page data yet)'}

TOP USER ACTIONS:
${analyticsSummary.top_events.length > 0
  ? analyticsSummary.top_events.map(e => `- ${e.name} (${e.count})`).join('\n')
  : '(no event data yet)'}

=== RULES ===

BASE44-FOCUSED RULE:
- ALL suggestions must be Base44-centric. Will Kode is the Base44 expert.
- Topics: Base44 features, entities & RLS, backend functions, integrations, prompting, MVP workflows, debugging, security, deployment, use cases, tactical playbooks for shipping on Base44.
- Do NOT recommend rival platforms (Cursor, Lovable, Bolt, v0, Replit, Windsurf, etc.) as the focus.

DATA-DRIVEN RULE:
- Anchor each idea in the engagement signals above. If a category/tag scores high, lean into it with a FRESH angle.
- If a top post performed well, suggest a complementary follow-up — NEVER a near-duplicate.
- If specific pages drive heavy traffic, consider topics that match that audience intent.

FRESHNESS RULE:
- Each idea must be FRESH — no duplicates or close rewrites of these recent titles:
${recentTitles.slice(0, 30).map(t => `  - ${t}`).join('\n')}

OUTPUT RULES:
- Exactly 5 ideas.
- Titles must be punchy, specific, benefit-driven.
- Mix categories — not all 5 in one bucket.
- Tags: 3–5 lowercase, hyphenated keywords.
- Description: 1–2 sentences explaining the angle.
- Include a short "why_this" field (1 sentence) tying the idea to specific engagement data above.`;

    const result = await base44.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: {
        type: 'object',
        properties: {
          ideas: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                title: { type: 'string' },
                description: { type: 'string' },
                category: { type: 'string' },
                tags: { type: 'array', items: { type: 'string' } },
                why_this: { type: 'string' },
              },
              required: ['title', 'description', 'category', 'tags', 'why_this'],
            },
          },
        },
        required: ['ideas'],
      },
    });

    const ideas = Array.isArray(result?.ideas) ? result.ideas.slice(0, 5) : [];
    return Response.json({ ideas, analytics: analyticsSummary });
  } catch (error) {
    console.error('suggestBlogIdeasFromAnalytics error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});