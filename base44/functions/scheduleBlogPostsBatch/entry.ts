import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

// Admin-only. Takes an array of blog post ideas
// ({ title, description, category, tags }) and generates each as a SCHEDULED
// blog post, auto-assigning the next available 8am, 10am, 3pm, or 6pm CT slot
// (max 4 posts per day). Returns the list of created posts.

function generateSlug(title) {
  return (title || 'untitled')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .trim();
}

// Convert a "wall clock" CT date+hour to a UTC ISO string.
// Uses the Intl API to determine the current CT offset (handles DST automatically).
function ctWallClockToUtcIso(year, monthIdx0, day, hour) {
  // Build a tentative UTC date matching the wall clock components.
  const tentativeUtc = new Date(Date.UTC(year, monthIdx0, day, hour, 0, 0, 0));

  // Format that UTC moment in Chicago time and read back the hour.
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
  const parts = fmt.formatToParts(tentativeUtc).reduce((acc, p) => {
    if (p.type !== 'literal') acc[p.type] = p.value;
    return acc;
  }, {});

  // Wall hour the tentativeUtc actually represents in CT.
  const ctHour = parseInt(parts.hour, 10);
  // Difference (in hours) between desired wall hour and actual CT hour.
  const diffHours = hour - ctHour;
  // Adjust the UTC moment by that diff so the CT wall clock matches.
  const finalUtc = new Date(tentativeUtc.getTime() + diffHours * 3600 * 1000);
  return finalUtc.toISOString();
}

// Get the date components (Y/M/D) of "now" expressed in CT.
function ctTodayParts() {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    hour12: false,
  });
  const parts = fmt.formatToParts(new Date()).reduce((acc, p) => {
    if (p.type !== 'literal') acc[p.type] = p.value;
    return acc;
  }, {});
  return {
    year: parseInt(parts.year, 10),
    month: parseInt(parts.month, 10) - 1, // 0-indexed
    day: parseInt(parts.day, 10),
    hour: parseInt(parts.hour, 10),
  };
}

// Generate the next N available slots (UTC ISO strings), respecting:
//   - 4 posts per day max (8am, 10am, 3pm, 6pm CT)
//   - Skip slots already taken by existing scheduled/published posts
//   - First slot must be in the future
async function nextAvailableSlots(base44, count) {
  const SLOT_HOURS = [8, 10, 15, 18]; // 8am, 10am, 3pm, 6pm CT

  // Pull existing scheduled + published posts that have a scheduled_publish_date,
  // so we don't double-book a slot.
  const existing = await base44.asServiceRole.entities.BlogPost.filter({
    scheduled_publish_date: { $ne: null },
  });
  const takenSet = new Set(
    (existing || [])
      .map(p => p.scheduled_publish_date)
      .filter(Boolean)
  );

  const today = ctTodayParts();
  const nowMs = Date.now();
  const slots = [];

  // Walk forward day by day until we have enough slots. Cap at 60 days for safety.
  for (let dayOffset = 0; dayOffset < 60 && slots.length < count; dayOffset++) {
    // Compute the date `dayOffset` days after today's CT date.
    const baseUtc = new Date(Date.UTC(today.year, today.month, today.day + dayOffset, 12, 0, 0));
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    const parts = fmt.formatToParts(baseUtc).reduce((acc, p) => {
      if (p.type !== 'literal') acc[p.type] = p.value;
      return acc;
    }, {});
    const year = parseInt(parts.year, 10);
    const monthIdx0 = parseInt(parts.month, 10) - 1;
    const day = parseInt(parts.day, 10);

    for (const hour of SLOT_HOURS) {
      if (slots.length >= count) break;
      const iso = ctWallClockToUtcIso(year, monthIdx0, day, hour);
      const slotMs = new Date(iso).getTime();
      if (slotMs <= nowMs) continue;       // skip past slots
      if (takenSet.has(iso)) continue;     // skip already-booked slots
      slots.push(iso);
      takenSet.add(iso);                   // prevent dupes within this batch
    }
  }

  return slots;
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
    const { ideas } = body || {};
    if (!Array.isArray(ideas) || ideas.length === 0) {
      return Response.json({ error: 'ideas array is required' }, { status: 400 });
    }

    // Reserve slots up front (one per idea).
    const slots = await nextAvailableSlots(base44, ideas.length);
    if (slots.length < ideas.length) {
      return Response.json({
        error: `Could only find ${slots.length} available slot(s) for ${ideas.length} idea(s).`,
      }, { status: 400 });
    }

    const created = [];
    const errors = [];

    for (let i = 0; i < ideas.length; i++) {
      const idea = ideas[i];
      const slotIso = slots[i];
      try {
        // Generate content via LLM (same prompt shape as generateBlogPostFromIdea).
        const cleanTags = Array.isArray(idea.tags)
          ? idea.tags.filter(t => typeof t === 'string' && t.trim())
          : [];
        const cleanCategory = typeof idea.category === 'string' && idea.category.trim()
          ? idea.category.trim()
          : 'Guides';

        const contentPrompt = `You are writing a blog post for KodeBase, a platform teaching "vibe coding" — building apps fast with AI assistance, hosted by Will Kode (a 30-year developer who keeps things real and practical).

Title: ${idea.title}
Category: ${cleanCategory}
Tags: ${cleanTags.join(', ')}

Angle / Description:
${idea.description || 'Write a high-value, practical post on this topic.'}

Write engaging, conversational HTML content. Use:
- <h2> for main sections (with a relevant emoji at the start of each heading)
- <h3> for subsections where appropriate
- <p> for paragraphs
- <ul> / <ol> / <li> for lists
- <blockquote> for callouts and key takeaways
- <strong> for emphasis on important terms
- Real, practical examples and actionable advice
- A confident, fun, encouraging tone — like Will Kode talking to a friend

Return ONLY the HTML body content (no <html>, <head>, <body>, no <h1> title — the title is rendered separately).`;

        const generated = await base44.integrations.Core.InvokeLLM({
          prompt: contentPrompt,
          response_json_schema: {
            type: 'object',
            properties: {
              content: { type: 'string' },
              excerpt: { type: 'string' },
              read_time: { type: 'string' },
            },
            required: ['content', 'excerpt', 'read_time'],
          },
        });

        // Featured image (non-blocking).
        let featuredImage = '';
        try {
          const imagePrompt = `A modern, vibrant editorial illustration for a blog post titled "${idea.title}". ${idea.description || ''}
Style: bold, cinematic, dark moody background with red/orange accent lighting, slight glow, high-quality digital art, no text or letters in the image, 16:9 composition, KodeBase brand vibe (developer / AI / coding aesthetic).`;
          const img = await base44.integrations.Core.GenerateImage({ prompt: imagePrompt });
          featuredImage = img?.url || '';
        } catch (imgErr) {
          console.error('Image generation failed:', imgErr.message);
        }

        const slug = generateSlug(idea.title);
        const postData = {
          title: idea.title,
          slug,
          categories: [cleanCategory],
          tags: cleanTags,
          prompt: idea.description || '',
          content: generated?.content || '',
          excerpt: generated?.excerpt || '',
          read_time: generated?.read_time || '',
          featured_image: featuredImage,
          status: 'scheduled',
          scheduled_publish_date: slotIso,
          author: 'Will Kode',
        };

        const post = await base44.asServiceRole.entities.BlogPost.create(postData);
        created.push(post);
      } catch (e) {
        console.error('Failed to schedule idea:', idea.title, e.message);
        errors.push({ title: idea.title, error: e.message });
      }
    }

    return Response.json({ created, errors });
  } catch (error) {
    console.error('scheduleBlogPostsBatch error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});