import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { code } = await req.json();
    if (!code || !code.trim()) {
      return Response.json({ valid: false, error: 'Code is required' });
    }

    const matches = await base44.asServiceRole.entities.BypassCode.filter({ code: code.trim() });
    if (matches.length === 0) {
      return Response.json({ valid: false, error: 'Invalid code' });
    }

    const entry = matches[0];

    if (entry.type === 'one_time' && entry.used) {
      return Response.json({ valid: false, error: 'This code has already been used' });
    }

    // Mark one-time codes as used
    if (entry.type === 'one_time') {
      await base44.asServiceRole.entities.BypassCode.update(entry.id, {
        used: true,
        used_by: user.email,
        used_at: new Date().toISOString(),
      });
    }

    return Response.json({ valid: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});