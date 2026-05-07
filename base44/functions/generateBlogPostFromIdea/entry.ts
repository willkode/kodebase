import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

// Admin-only. Takes a blog post idea ({ title, description, category, tags })
// and generates a full HTML blog post + AI featured image, then creates a draft
// BlogPost record.

function generateSlug(title) {
  return (title || 'untitled')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .trim();
}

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

    const body = await req.json().catch(() => ({}));
    const { title, description, category, tags } = body || {};

    if (!title || typeof title !== 'string') {
      return Response.json({ error: 'title is required' }, { status: 400 });
    }

    const cleanTags = Array.isArray(tags) ? tags.filter(t => typeof t === 'string' && t.trim()) : [];
    const cleanCategory = typeof category === 'string' && category.trim() ? category.trim() : 'Guides';

    // 1. Generate the blog post content with the LLM.
    const contentPrompt = `You are writing a blog post for KodeBase, a platform teaching "vibe coding" — building apps fast with AI assistance, hosted by Will Kode (a 30-year developer who keeps things real and practical).

Title: ${title}
Category: ${cleanCategory}
Tags: ${cleanTags.join(', ')}

Angle / Description:
${description || 'Write a high-value, practical post on this topic.'}

Write engaging, conversational HTML content. Use:
- <h2> for main sections (with a relevant emoji at the start of each heading)
- <h3> for subsections where appropriate
- <p> for paragraphs
- <ul> / <ol> / <li> for lists
- <blockquote> for callouts and key takeaways
- <strong> for emphasis on important terms
- Real, practical examples and actionable advice
- A confident, fun, encouraging tone — like Will Kode talking to a friend

Structure suggestion:
1. Hook intro (why this matters)
2. 3–6 main sections with H2 headings
3. Practical "do this now" tips
4. Quick recap / cheat sheet at the end

Return ONLY the HTML body content (no <html>, <head>, <body>, no <h1> title — the title is rendered separately).`;

    const generated = await base44.integrations.Core.InvokeLLM({
      prompt: contentPrompt,
      response_json_schema: {
        type: 'object',
        properties: {
          content: { type: 'string', description: 'Full HTML body of the blog post' },
          excerpt: { type: 'string', description: '1–2 sentence preview summary' },
          read_time: { type: 'string', description: 'Estimated read time like "8 min read"' },
        },
        required: ['content', 'excerpt', 'read_time'],
      },
    });

    // 2. Generate the AI featured image.
    let featuredImage = '';
    try {
      const imagePrompt = `A modern, vibrant editorial illustration for a blog post titled "${title}". ${description || ''}
Style: bold, cinematic, dark moody background with red/orange accent lighting, slight glow, high-quality digital art, no text or letters in the image, 16:9 composition, KodeBase brand vibe (developer / AI / coding aesthetic).`;
      const img = await base44.integrations.Core.GenerateImage({ prompt: imagePrompt });
      featuredImage = img?.url || '';
    } catch (imgErr) {
      // Image is non-blocking — proceed without one if generation fails.
      console.error('Image generation failed:', imgErr.message);
    }

    // 3. Create the BlogPost as a draft.
    const slug = generateSlug(title);
    const postData = {
      title,
      slug,
      categories: [cleanCategory],
      tags: cleanTags,
      prompt: description || '',
      content: generated?.content || '',
      excerpt: generated?.excerpt || '',
      read_time: generated?.read_time || '',
      featured_image: featuredImage,
      status: 'draft',
      author: 'Will Kode',
    };

    const post = await base44.asServiceRole.entities.BlogPost.create(postData);

    return Response.json({ post });
  } catch (error) {
    console.error('generateBlogPostFromIdea error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});