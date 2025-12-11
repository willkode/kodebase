import { createClientFromRequest } from 'npm:@base44/sdk@0.8.4';

const X_BEARER_TOKEN = Deno.env.get('X_BEARER_TOKEN');

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const user = await base44.auth.me();

        if (!user) {
            return Response.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { username } = await req.json();

        // Get user ID from username
        const userResponse = await fetch(
            `https://api.twitter.com/2/users/by/username/${username}`,
            {
                headers: {
                    'Authorization': `Bearer ${X_BEARER_TOKEN}`,
                    'Content-Type': 'application/json',
                }
            }
        );

        if (!userResponse.ok) {
            const error = await userResponse.text();
            return Response.json({ error: `Failed to fetch user: ${error}` }, { status: userResponse.status });
        }

        const userData = await userResponse.json();
        const userId = userData.data.id;

        // Get user's tweets
        const tweetsResponse = await fetch(
            `https://api.twitter.com/2/users/${userId}/tweets?max_results=10&tweet.fields=created_at,public_metrics,text&expansions=attachments.media_keys&media.fields=url,preview_image_url`,
            {
                headers: {
                    'Authorization': `Bearer ${X_BEARER_TOKEN}`,
                    'Content-Type': 'application/json',
                }
            }
        );

        if (!tweetsResponse.ok) {
            const error = await tweetsResponse.text();
            return Response.json({ error: `Failed to fetch tweets: ${error}` }, { status: tweetsResponse.status });
        }

        const tweetsData = await tweetsResponse.json();

        return Response.json({ 
            success: true,
            tweets: tweetsData.data || [],
            includes: tweetsData.includes || {}
        });
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});