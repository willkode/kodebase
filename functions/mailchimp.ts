import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';
import mailchimp from 'npm:@mailchimp/mailchimp_marketing';

mailchimp.setConfig({
    apiKey: Deno.env.get("MAILCHIMP_API_KEY"),
    server: Deno.env.get("MAILCHIMP_SERVER_PREFIX"),
});

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const user = await base44.auth.me();

        if (!user) {
            return Response.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { email, firstName, lastName, tags } = await req.json();

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            return Response.json({ error: 'Valid email is required' }, { status: 400 });
        }

        // Only allow subscribing own email or admin
        if (email !== user.email && user.role !== 'admin') {
            return Response.json({ error: 'You can only subscribe your own email' }, { status: 403 });
        }

        const response = await mailchimp.lists.addListMember(
            Deno.env.get("MAILCHIMP_AUDIENCE_ID"),
            {
                email_address: email,
                status: "subscribed",
                merge_fields: {
                    FNAME: String(firstName || "").slice(0, 50),
                    LNAME: String(lastName || "").slice(0, 50),
                },
                tags: Array.isArray(tags) ? tags.slice(0, 10) : [],
            }
        );

        return Response.json({ success: true, id: response.id });
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});