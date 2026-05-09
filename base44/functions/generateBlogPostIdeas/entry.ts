import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

// Admin-only. Generates 5 fresh blog post topic ideas for KodeBase based on
// existing published BlogPost categories, tags, and recent titles to avoid duplicates.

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

    // Pull recent posts as context (service role for full visibility).
    const recentPosts = await base44.asServiceRole.entities.BlogPost.list('-created_date', 60);

    // Build context for the LLM.
    const recentTitles = recentPosts.map(p => p.title).filter(Boolean);
    const allCategories = Array.from(new Set(
      recentPosts.flatMap(p => Array.isArray(p.categories) ? p.categories : [])
    )).filter(Boolean);
    const allTags = Array.from(new Set(
      recentPosts.flatMap(p => Array.isArray(p.tags) ? p.tags : [])
    )).filter(Boolean);

    const prompt = `You are a senior content strategist for KodeBase — a Base44-focused platform that teaches "vibe coding": building full-stack apps fast with AI assistance on Base44, hosted by Will Kode (a 30-year developer and Base44 expert).

Your job: suggest 5 fresh, high-value blog post ideas that would resonate with the KodeBase audience (indie builders, vibe coders, founders, and no-code/low-code app makers shipping MVPs on Base44).

BASE44-FOCUSED RULE (IMPORTANT):
- ALL suggestions must be Base44-centric. Will Kode is the Base44 expert and KodeBase serves the Base44 community.
- Topics should cover: Base44 features, Base44 entities & RLS, Base44 backend functions, Base44 integrations & connectors, Base44 prompting tips, Base44 MVP workflows, Base44 debugging, Base44 security, Base44 deployment & domains, Base44 use cases, Base44 vs alternatives (only when it serves Base44 readers), and tactical playbooks for shipping on Base44.
- Do NOT suggest generic AI-coding topics that don't tie back to Base44.
- Do NOT recommend or position rival platforms (Cursor, Lovable, Bolt, v0, Replit, Windsurf, etc.) as the focus of a post.

EXISTING CATEGORIES IN USE:
${allCategories.length > 0 ? allCategories.join(', ') : '(none yet)'}

EXISTING TAGS IN USE:
${allTags.length > 0 ? allTags.slice(0, 50).join(', ') : '(none yet)'}

RECENT BLOG POST TITLES (DO NOT DUPLICATE OR CLOSELY OVERLAP WITH THESE):
${recentTitles.length > 0 ? recentTitles.map(t => `- ${t}`).join('\n') : '(none yet)'}

RULES:
- Each idea must be FRESH — no duplicates or close rewrites of recent titles above.
- Titles should be punchy, specific, benefit-driven, and curiosity-inducing.
- Mix categories — don't suggest 5 in the same category.
- Prefer practical, actionable angles (frameworks, audits, checklists, walkthroughs, mindset shifts).
- Each suggested category should match an existing category if a good fit exists; otherwise propose a sensible new one.
- Tags should be 3–5 lowercase, hyphenated keywords relevant to the post.
- Description: 1–2 sentences explaining the angle and why a reader would click.

Return exactly 5 ideas.`;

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
              },
              required: ['title', 'description', 'category', 'tags'],
            },
          },
        },
        required: ['ideas'],
      },
    });

    const ideas = Array.isArray(result?.ideas) ? result.ideas.slice(0, 5) : [];
    return Response.json({ ideas });
  } catch (error) {
    console.error('generateBlogPostIdeas error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});