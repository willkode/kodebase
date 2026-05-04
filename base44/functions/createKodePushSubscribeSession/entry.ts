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

    const baseUrl = Deno.env.get("KODEPUSH_API_BASE_URL") || "https://api.kodebase.us";

    const response = await fetch(`${baseUrl}/v1/subscribe/sessions`, {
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

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error("KodePush API error:", response.status, result);
      return Response.json({
        error: result.error || result.message || `KodePush API returned ${response.status}`,
        upstream_status: response.status
      }, { status: response.status });
    }

    return Response.json({ subscribe_url: result.subscribe_url });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});