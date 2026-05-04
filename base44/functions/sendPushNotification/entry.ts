import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const caller = await base44.auth.me();
    if (!caller) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { user_id, title, message, type, action_path, action_url, data, priority } = await req.json();

    if (!user_id || !title || !message || !type) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    const apiKey = Deno.env.get("KODEPUSH_API_KEY");
    if (!apiKey) {
      return Response.json({ error: "KODEPUSH_API_KEY is not configured" }, { status: 500 });
    }

    const response = await fetch("https://api.kodebase.us/v1/notifications/send", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        external_user_id: user_id,
        title,
        message,
        type,
        action_path,
        action_url,
        priority: priority || "normal",
        data: data || {}
      })
    });

    const result = await response.json();
    if (!response.ok) {
      return Response.json({ error: result.error || "KodePush send failed" }, { status: response.status });
    }

    await base44.asServiceRole.entities.Notification.create({
      user_id,
      title,
      message,
      type,
      action_url: action_url || null,
      data: data || null,
      provider: "kodepush",
      provider_job_id: result.job_id,
      status: "queued",
      read: false
    });

    return Response.json({ success: true, job_id: result.job_id });
  } catch (error) {
    console.error("sendPushNotification error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});