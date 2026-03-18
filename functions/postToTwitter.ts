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

    const { postId, content } = await req.json();
    if (!content) {
      return Response.json({ error: 'Content is required' }, { status: 400 });
    }

    const apiKey = Deno.env.get('X_API_KEY');
    const apiSecret = Deno.env.get('X_API_SECRET');
    const accessToken = Deno.env.get('X_ACCESS_TOKEN');
    const accessTokenSecret = Deno.env.get('X_ACCESS_TOKEN_SECRET');

    if (!apiKey || !apiSecret || !accessToken || !accessTokenSecret) {
      return Response.json({ error: 'Twitter API credentials not configured' }, { status: 500 });
    }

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

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        ...authHeader,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text: content }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Twitter API error:', JSON.stringify(data));
      if (postId) {
        await base44.asServiceRole.entities.SocialPost.update(postId, {
          twitter_status: 'failed',
          error_message: data?.detail || data?.title || 'Twitter posting failed',
        });
      }
      return Response.json({ error: data?.detail || 'Failed to post to Twitter', details: data }, { status: response.status });
    }

    if (postId) {
      await base44.asServiceRole.entities.SocialPost.update(postId, {
        twitter_post_id: data.data?.id,
        twitter_status: 'posted',
      });
    }

    return Response.json({ success: true, tweet_id: data.data?.id });
  } catch (error) {
    console.error('postToTwitter error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});