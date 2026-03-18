import { createClientFromRequest } from 'npm:@base44/sdk@0.8.21';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const { postId, content } = await req.json();
    if (!content) {
      return Response.json({ error: 'Content is required' }, { status: 400 });
    }

    const { accessToken } = await base44.asServiceRole.connectors.getConnection('linkedin');
    if (!accessToken) {
      return Response.json({ error: 'LinkedIn not connected' }, { status: 500 });
    }

    // Get the user's LinkedIn profile to get the person URN
    const profileRes = await fetch('https://api.linkedin.com/v2/userinfo', {
      headers: { 'Authorization': `Bearer ${accessToken}` },
    });

    if (!profileRes.ok) {
      const errData = await profileRes.text();
      console.error('LinkedIn profile error:', errData);
      return Response.json({ error: 'Failed to get LinkedIn profile' }, { status: 500 });
    }

    const profile = await profileRes.json();
    const personUrn = `urn:li:person:${profile.sub}`;

    // Create a LinkedIn post using the Posts API
    const postRes = await fetch('https://api.linkedin.com/v2/ugcPosts', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'X-Restli-Protocol-Version': '2.0.0',
      },
      body: JSON.stringify({
        author: personUrn,
        lifecycleState: 'PUBLISHED',
        specificContent: {
          'com.linkedin.ugc.ShareContent': {
            shareCommentary: { text: content },
            shareMediaCategory: 'NONE',
          },
        },
        visibility: {
          'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC',
        },
      }),
    });

    if (!postRes.ok) {
      const errData = await postRes.text();
      console.error('LinkedIn post error:', errData);
      if (postId) {
        await base44.asServiceRole.entities.SocialPost.update(postId, {
          linkedin_status: 'failed',
          error_message: errData || 'LinkedIn posting failed',
        });
      }
      return Response.json({ error: 'Failed to post to LinkedIn', details: errData }, { status: postRes.status });
    }

    const postData = await postRes.json();
    const linkedinPostId = postData.id || '';

    if (postId) {
      await base44.asServiceRole.entities.SocialPost.update(postId, {
        linkedin_post_id: linkedinPostId,
        linkedin_status: 'posted',
      });
    }

    return Response.json({ success: true, linkedin_post_id: linkedinPostId });
  } catch (error) {
    console.error('postToLinkedIn error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});