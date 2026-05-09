import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

// Runs on a schedule. Finds BlogPosts with status='scheduled' whose
// scheduled_publish_date is now or in the past, and flips them to 'published'.
// Admin-only when invoked manually; the platform scheduler bypasses auth.

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    // If called by an end user (not the scheduler), require admin.
    let user = null;
    try { user = await base44.auth.me(); } catch (_e) { /* scheduler context */ }
    if (user && user.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const nowIso = new Date().toISOString();

    // Use service role so we can update regardless of caller context.
    const due = await base44.asServiceRole.entities.BlogPost.filter({
      status: 'scheduled',
      scheduled_publish_date: { $lte: nowIso },
    });

    let publishedCount = 0;
    const errors = [];

    for (const post of due || []) {
      try {
        await base44.asServiceRole.entities.BlogPost.update(post.id, {
          status: 'published',
        });
        publishedCount++;
      } catch (e) {
        errors.push({ id: post.id, error: e.message });
      }
    }

    return Response.json({
      checked: due?.length || 0,
      published: publishedCount,
      errors,
      now: nowIso,
    });
  } catch (error) {
    console.error('publishScheduledBlogPosts error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});