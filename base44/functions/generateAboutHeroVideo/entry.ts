import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const body = await req.json().catch(() => ({}));
    const prompt = body.prompt || "Dark developer workspace with multiple monitors glowing with red dashboards and code, steam rising from a coffee mug, ambient red and orange lighting, cinematic slow dolly shot, 4K, shallow depth of field, moody tech atmosphere";

    const result = await base44.integrations.Core.GenerateVideo({ prompt });

    return Response.json({ success: true, result, prompt });
  } catch (error) {
    console.error('generateAboutHeroVideo error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});