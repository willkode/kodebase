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

        try {
            await mailchimp.lists.addListMember(
                Deno.env.get("MAILCHIMP_AUDIENCE_ID"),
                {
                    email_address: email,
                    status: "subscribed",
                    tags: ["Live Stream"],
                }
            );
        } catch (mcError) {
            // If already subscribed, just add the tag
            if (mcError.status === 400 && mcError.response?.body?.title === "Member Exists") {
                const subscriberHash = await getMd5Hash(email.toLowerCase());
                await mailchimp.lists.updateListMemberTags(
                    Deno.env.get("MAILCHIMP_AUDIENCE_ID"),
                    subscriberHash,
                    { tags: [{ name: "Live Stream", status: "active" }] }
                );
            } else {
                throw mcError;
            }
        }

        return Response.json({ success: true });
    } catch (error) {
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