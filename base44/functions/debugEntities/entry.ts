import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    // Use getConfig to find what URL the SDK is using
    const config = base44.getConfig ? base44.getConfig() : null;
    
    return Response.json({ 
      config,
      appId: Deno.env.get('BASE44_APP_ID'),
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});