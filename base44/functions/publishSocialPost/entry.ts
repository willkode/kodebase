import { createClientFromRequest } from 'npm:@base44/sdk@0.8.21';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const { postId } = await req.json();
    if (!postId) {
      return Response.json({ error: 'postId is required' }, { status: 400 });
    }

    const posts = await base44.asServiceRole.entities.SocialPost.filter({ id: postId });
    const post = posts[0];
    if (!post) {
      return Response.json({ error: 'Post not found' }, { status: 404 });
    }

    const results = { twitter: null, linkedin: null, linkedin_company: null };

    // Post to Twitter if selected — use twitter_content if available
    if (post.platforms?.includes('twitter')) {
      const twitterRes = await base44.functions.invoke('postToTwitter', {
        postId: post.id,
        content: post.twitter_content || post.content,
        image_url: post.image_url || '',
      });
      results.twitter = twitterRes.data;
    }

    // Post to LinkedIn personal if selected
    if (post.platforms?.includes('linkedin')) {
      const linkedinRes = await base44.functions.invoke('postToLinkedIn', {
        postId: post.id,
        content: post.content,
        image_url: post.image_url || '',
        target: 'personal',
      });
      results.linkedin = linkedinRes.data;
    }

    // Post to LinkedIn company page if selected
    if (post.platforms?.includes('linkedin_company')) {
      const linkedinCompanyRes = await base44.functions.invoke('postToLinkedIn', {
        postId: post.id,
        content: post.content,
        image_url: post.image_url || '',
        target: 'company',
      });
      results.linkedin_company = linkedinCompanyRes.data;
    }

    // Determine overall status
    const twitterOk = !post.platforms?.includes('twitter') || results.twitter?.success;
    const linkedinOk = !post.platforms?.includes('linkedin') || results.linkedin?.success;
    const linkedinCompanyOk = !post.platforms?.includes('linkedin_company') || results.linkedin_company?.success;
    const allOk = twitterOk && linkedinOk && linkedinCompanyOk;

    await base44.asServiceRole.entities.SocialPost.update(post.id, {
      status: allOk ? 'published' : 'failed',
      published_at: allOk ? new Date().toISOString() : undefined,
      error_message: allOk ? undefined : JSON.stringify(results),
    });

    return Response.json({ success: allOk, results });
  } catch (error) {
    console.error('publishSocialPost error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});