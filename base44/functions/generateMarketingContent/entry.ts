import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only. Generates a Blog Post OR a Social Post draft (Twitter/X + LinkedIn)
// using InvokeLLM + GenerateImage, then saves the draft to the database.
// Returns the saved draft so the UI can preview it.

function slugify(s) {
  return (s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || `post-${Date.now()}`;
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Forbidden: admin only' }, { status: 403 });
    }

    const body = await req.json();
    const {
      type, // 'blog' | 'social'
      topic = '',
      details = '',
      instructions = '',
      tone = 'professional',
      // blog
      categories = [],
      tags = [],
      // social
      platforms = ['twitter', 'linkedin'],
      includeImage = true,
    } = body || {};

    if (!type || !['blog', 'social'].includes(type)) {
      return Response.json({ error: 'type must be "blog" or "social"' }, { status: 400 });
    }
    if (!topic.trim()) {
      return Response.json({ error: 'topic is required' }, { status: 400 });
    }

    // ----- BLOG POST -----
    if (type === 'blog') {
      const blogPrompt = `You are writing a high-quality blog post for KodeBase (kodebase.us), a platform for AI builders / vibe coders, hosted by Will Kode.

Topic: ${topic}
${details ? `Additional details / context:\n${details}\n` : ''}${instructions ? `Specific instructions:\n${instructions}\n` : ''}Tone: ${tone}

Return JSON with these fields:
- title: catchy, specific blog title (max 80 chars)
- excerpt: 1-2 sentence preview (max 200 chars)
- content: full blog post in HTML (use <h2>, <h3>, <p>, <ul>, <li>, <strong>, <blockquote>, <code>, <pre>). 600-1200 words. No <html>/<body> wrapper. No markdown.
- read_time: e.g. "5 min read"
- suggested_tags: array of 3-6 short relevant tags
- image_prompt: a vivid, detailed prompt for an AI image generator that would produce a great featured image for this post (no text in image, modern editorial style)`;

      const llmResp = await base44.asServiceRole.integrations.Core.InvokeLLM({
        prompt: blogPrompt,
        response_json_schema: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            excerpt: { type: 'string' },
            content: { type: 'string' },
            read_time: { type: 'string' },
            suggested_tags: { type: 'array', items: { type: 'string' } },
            image_prompt: { type: 'string' },
          },
          required: ['title', 'content'],
        },
      });

      let featured_image = '';
      if (includeImage && llmResp.image_prompt) {
        try {
          const img = await base44.asServiceRole.integrations.Core.GenerateImage({
            prompt: llmResp.image_prompt,
          });
          featured_image = img?.url || '';
        } catch (e) {
          // image failure shouldn't block content save
          console.warn('Image generation failed:', e.message);
        }
      }

      const finalTags = Array.from(new Set([...(tags || []), ...(llmResp.suggested_tags || [])]))
        .filter(Boolean)
        .slice(0, 8);

      const draft = await base44.asServiceRole.entities.BlogPost.create({
        title: llmResp.title,
        slug: slugify(llmResp.title),
        categories: categories || [],
        tags: finalTags,
        prompt: `${topic}\n\n${details}\n\n${instructions}`.trim(),
        content: llmResp.content,
        excerpt: llmResp.excerpt || '',
        featured_image,
        status: 'draft',
        author: 'Will Kode',
        read_time: llmResp.read_time || '',
      });

      return Response.json({ ok: true, type: 'blog', draft });
    }

    // ----- SOCIAL POST -----
    const allowedPlatforms = (platforms || []).filter((p) => ['twitter', 'linkedin'].includes(p));
    if (allowedPlatforms.length === 0) {
      return Response.json({ error: 'At least one platform (twitter or linkedin) required' }, { status: 400 });
    }

    const socialPrompt = `You are writing a social media post for KodeBase, a platform for AI builders / vibe coders.

Topic: ${topic}
${details ? `Additional details / context:\n${details}\n` : ''}${instructions ? `Specific instructions:\n${instructions}\n` : ''}Tone: ${tone}
Target platforms: ${allowedPlatforms.join(', ')}

Return JSON with these fields:
- content: LinkedIn-friendly version. 2-5 short paragraphs. Can use line breaks and emojis sparingly. End with a question or CTA. Include 3-6 relevant hashtags at the end. Max 2800 chars.
- twitter_content: Twitter/X-friendly version. ONE post, max 270 chars including hashtags. Punchy hook, 1-3 hashtags max. No "thread" formatting.
- image_prompt: a vivid, detailed prompt for an AI image generator (no text in image, eye-catching, social-media ready, modern style)`;

    const llmResp = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt: socialPrompt,
      response_json_schema: {
        type: 'object',
        properties: {
          content: { type: 'string' },
          twitter_content: { type: 'string' },
          image_prompt: { type: 'string' },
        },
        required: ['content'],
      },
    });

    let image_url = '';
    if (includeImage && llmResp.image_prompt) {
      try {
        const img = await base44.asServiceRole.integrations.Core.GenerateImage({
          prompt: llmResp.image_prompt,
        });
        image_url = img?.url || '';
      } catch (e) {
        console.warn('Image generation failed:', e.message);
      }
    }

    const draft = await base44.asServiceRole.entities.SocialPost.create({
      content: llmResp.content,
      twitter_content: llmResp.twitter_content || '',
      platforms: allowedPlatforms,
      status: 'draft',
      image_url,
      source_type: 'ai_generated',
    });

    return Response.json({ ok: true, type: 'social', draft });
  } catch (error) {
    console.error('generateMarketingContent error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});