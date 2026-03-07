import mailchimp from 'npm:@mailchimp/mailchimp_marketing@3.0.80';

mailchimp.setConfig({
    apiKey: Deno.env.get("MAILCHIMP_API_KEY"),
    server: Deno.env.get("MAILCHIMP_SERVER_PREFIX"),
});

Deno.serve(async (req) => {
    try {
        const { email } = await req.json();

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