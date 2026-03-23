import mailchimp from 'npm:@mailchimp/mailchimp_marketing@3.0.80';

mailchimp.setConfig({
    apiKey: Deno.env.get("MAILCHIMP_API_KEY"),
    server: Deno.env.get("MAILCHIMP_SERVER_PREFIX"),
});

// Simple in-memory rate limiter: max 5 requests per IP per 10 minutes
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

function isRateLimited(ip) {
    const now = Date.now();
    const entry = rateLimitMap.get(ip);
    if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
        rateLimitMap.set(ip, { windowStart: now, count: 1 });
        return false;
    }
    entry.count++;
    if (entry.count > RATE_LIMIT_MAX) return true;
    return false;
}

Deno.serve(async (req) => {
    try {
        const clientIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
        if (isRateLimited(clientIp)) {
            return Response.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
        }

        const body = await req.json();
        const { email, website } = body;

        // Honeypot: if the hidden "website" field is filled, it's a bot
        if (website) {
            // Silently accept to not tip off bots
            return Response.json({ success: true });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            return Response.json({ error: 'Valid email is required' }, { status: 400 });
        }

        const response = await mailchimp.lists.addListMember(
            Deno.env.get("MAILCHIMP_AUDIENCE_ID"),
            {
                email_address: email,
                status: "subscribed",
                tags: ["coming-soon"],
            }
        );

        return Response.json({ success: true, id: response.id });
    } catch (error) {
        const body = error.response?.body || error.response?.text || {};
        // Mailchimp returns 400 if already subscribed
        if (error.status === 400 && (body.title === "Member Exists" || String(body).includes("Member Exists"))) {
            return Response.json({ success: true, already_subscribed: true });
        }
        console.error("Mailchimp error:", JSON.stringify(body), error.message);
        return Response.json({ error: body.detail || error.message || "Subscription failed" }, { status: 500 });
    }
});