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

        const subscriberHash = await getMd5Hash(email.toLowerCase());
        const listId = Deno.env.get("MAILCHIMP_AUDIENCE_ID");

        // Use PUT (setListMember) - creates or updates
        await mailchimp.lists.setListMember(listId, subscriberHash, {
            email_address: email,
            status_if_new: "subscribed",
        });

        // Add "Live Stream" tag
        await mailchimp.lists.updateListMemberTags(listId, subscriberHash, {
            tags: [{ name: "Live Stream", status: "active" }],
        });

        return Response.json({ success: true });
    } catch (error) {
        console.error("Mailchimp error:", JSON.stringify(error?.response?.body || error.message));
        return Response.json({ error: error.message }, { status: 500 });
    }
});

async function getMd5Hash(input) {
    const encoder = new TextEncoder();
    const data = encoder.encode(input);
    const hashBuffer = await crypto.subtle.digest("MD5", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}