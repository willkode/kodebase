import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json().catch(() => ({}));
    const { apiKey, appId } = body;

    const serverUrl = 'https://app.base44.com';
    const url = `${serverUrl}/api/apps/${appId}/entity-schemas`;

    // Try multiple header formats
    const headerVariants = [
      { 'api_key': apiKey },
      { 'ApiKey': apiKey },
      { 'Authorization': `Bearer ${apiKey}` },
      { 'x-api-key': apiKey },
    ];

    const results = {};
    for (const headers of headerVariants) {
      const label = Object.keys(headers)[0];
      try {
        const res = await fetch(url, {
          headers: { 'Content-Type': 'application/json', ...headers }
        });
        const ct = res.headers.get('content-type') || '';
        const text = await res.text();
        results[label] = { status: res.status, preview: text.slice(0, 300) };
      } catch (e) {
        results[label] = { error: e.message };
      }
    }

    return Response.json({ url, results });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});