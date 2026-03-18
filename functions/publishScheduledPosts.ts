import { createClientFromRequest } from 'npm:@base44/sdk@0.8.21';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    // Find all scheduled posts whose time has passed
    const scheduledPosts = await base44.asServiceRole.entities.SocialPost.filter({ status: 'scheduled' });
    const now = new Date();
    const duePosts = scheduledPosts.filter(p => p.scheduled_time && new Date(p.scheduled_time) <= now);

    if (duePosts.length === 0) {
      return Response.json({ message: 'No posts due for publishing', count: 0 });
    }

    const results = [];
    for (const post of duePosts) {
      const res = await base44.functions.invoke('publishSocialPost', { postId: post.id });
      results.push({ id: post.id, result: res.data });
    }

    return Response.json({ message: `Published ${duePosts.length} post(s)`, count: duePosts.length, results });
  } catch (error) {
    console.error('publishScheduledPosts error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});