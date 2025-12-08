import { createClientFromRequest } from 'npm:@base44/sdk@0.8.4';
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

        const response = await mailchimp.lists.addListMember(
            Deno.env.get("MAILCHIMP_AUDIENCE_ID"),
            {
                email_address: email,
                status: "subscribed",
                merge_fields: {
                    FNAME: firstName || "",
                    LNAME: lastName || "",
                },
                tags: tags || [],
            }
        );

        return Response.json({ success: true, id: response.id });
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});