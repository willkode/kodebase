import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const caller = await base44.auth.me();
    if (!caller) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const apiKey = Deno.env.get("KODEPUSH_API_KEY");
    if (!apiKey) {
      return Response.json({ error: "KODEPUSH_API_KEY is not configured" }, { status: 500 });
    }

    const response = await fetch("https://api.kodebase.us/v1/subscribe/sessions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        external_user_id: caller.id,
        email: caller.email,
        name: caller.full_name
      })
    });

    const result = await response.json();
    if (!response.ok) {
      return Response.json({ error: result.error || "Failed to create subscribe session" }, { status: response.status });
    }

    return Response.json({ subscribe_url: result.subscribe_url });
  } catch (error) {
    console.error("createKodePushSubscribeSession error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});