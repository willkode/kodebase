import { createClientFromRequest } from 'npm:@base44/sdk@0.8.21';
import OAuth from 'npm:oauth-1.0a@2.2.6';
import crypto from 'node:crypto';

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

    // Process only the first due post to stay within time limits
    const post = duePosts[0];
    const results = { twitter: null, linkedin: null };

    // --- Twitter ---
    if (post.platforms?.includes('twitter')) {
      try {
        const twitterContent = post.twitter_content || post.content;
        const apiKey = Deno.env.get('X_API_KEY');
        const apiSecret = Deno.env.get('X_API_SECRET');
        const accessToken = Deno.env.get('X_ACCESS_TOKEN');
        const accessTokenSecret = Deno.env.get('X_ACCESS_TOKEN_SECRET');

        if (!apiKey || !apiSecret || !accessToken || !accessTokenSecret) {
          results.twitter = { success: false, error: 'Twitter API credentials not configured' };
        } else {
          const oauth = new OAuth({
            consumer: { key: apiKey, secret: apiSecret },
            signature_method: 'HMAC-SHA1',
            hash_function(baseString, key) {
              return crypto.createHmac('sha1', key).update(baseString).digest('base64');
            },
          });

          const url = 'https://api.twitter.com/2/tweets';
          const token = { key: accessToken, secret: accessTokenSecret };
          const authHeader = oauth.toHeader(oauth.authorize({ url, method: 'POST' }, token));

          const twitterRes = await fetch(url, {
            method: 'POST',
            headers: { ...authHeader, 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: twitterContent }),
          });

          const twitterData = await twitterRes.json();

          if (twitterRes.ok) {
            await base44.asServiceRole.entities.SocialPost.update(post.id, {
              twitter_post_id: twitterData.data?.id,
              twitter_status: 'posted',
            });
            results.twitter = { success: true, tweet_id: twitterData.data?.id };
          } else {
            console.error('Twitter API error:', JSON.stringify(twitterData));
            await base44.asServiceRole.entities.SocialPost.update(post.id, {
              twitter_status: 'failed',
              error_message: twitterData?.detail || 'Twitter posting failed',
            });
            results.twitter = { success: false, error: twitterData?.detail || 'Failed' };
          }
        }
      } catch (tErr) {
        console.error('Twitter error:', tErr.message);
        results.twitter = { success: false, error: tErr.message };
        await base44.asServiceRole.entities.SocialPost.update(post.id, { twitter_status: 'failed' });
      }
    }

    // --- LinkedIn ---
    if (post.platforms?.includes('linkedin')) {
      try {
        const { accessToken: liToken } = await base44.asServiceRole.connectors.getConnection('linkedin');
        if (!liToken) {
          results.linkedin = { success: false, error: 'LinkedIn not connected' };
        } else {
          // Get profile
          const profileRes = await fetch('https://api.linkedin.com/v2/userinfo', {
            headers: { 'Authorization': `Bearer ${liToken}` },
          });

          if (!profileRes.ok) {
            throw new Error('Failed to get LinkedIn profile');
          }

          const profile = await profileRes.json();
          const personUrn = `urn:li:person:${profile.sub}`;

          // Build post payload (skip image upload to save time)
          const shareContent = {
            shareCommentary: { text: post.content },
            shareMediaCategory: 'NONE',
          };

          const postRes = await fetch('https://api.linkedin.com/v2/ugcPosts', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${liToken}`,
              'Content-Type': 'application/json',
              'X-Restli-Protocol-Version': '2.0.0',
            },
            body: JSON.stringify({
              author: personUrn,
              lifecycleState: 'PUBLISHED',
              specificContent: { 'com.linkedin.ugc.ShareContent': shareContent },
              visibility: { 'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC' },
            }),
          });

          if (!postRes.ok) {
            const errData = await postRes.text();
            console.error('LinkedIn post error:', errData);
            await base44.asServiceRole.entities.SocialPost.update(post.id, {
              linkedin_status: 'failed',
              error_message: errData || 'LinkedIn posting failed',
            });
            results.linkedin = { success: false, error: errData };
          } else {
            const postData = await postRes.json();
            await base44.asServiceRole.entities.SocialPost.update(post.id, {
              linkedin_post_id: postData.id || '',
              linkedin_status: 'posted',
            });
            results.linkedin = { success: true, linkedin_post_id: postData.id };
          }
        }
      } catch (liErr) {
        console.error('LinkedIn error:', liErr.message);
        results.linkedin = { success: false, error: liErr.message };
        await base44.asServiceRole.entities.SocialPost.update(post.id, { linkedin_status: 'failed' });
      }
    }

    // Determine overall status
    const twitterOk = !post.platforms?.includes('twitter') || results.twitter?.success;
    const linkedinOk = !post.platforms?.includes('linkedin') || results.linkedin?.success;
    const allOk = twitterOk && linkedinOk;

    await base44.asServiceRole.entities.SocialPost.update(post.id, {
      status: allOk ? 'published' : 'failed',
      published_at: allOk ? new Date().toISOString() : undefined,
      error_message: allOk ? undefined : JSON.stringify(results),
    });

    return Response.json({
      message: `Processed 1 of ${duePosts.length} due post(s)`,
      post_id: post.id,
      success: allOk,
      results,
      remaining: duePosts.length - 1,
    });
  } catch (error) {
    console.error('publishScheduledPosts error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});