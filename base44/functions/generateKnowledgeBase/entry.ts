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