import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { targetApiKey } = await req.json();

    if (!targetApiKey || typeof targetApiKey !== 'string' || targetApiKey.trim().length < 10) {
      return Response.json({ error: 'A valid API key is required.' }, { status: 400 });
    }

    const key = targetApiKey.trim();

    // Decode the JWT to extract appId (payload is the second segment)
    let appId;
    try {
      const parts = key.split('.');
      if (parts.length < 2) throw new Error('Not a valid JWT');
      const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
      appId = payload.app_id || payload.appId || payload.sub;
      if (!appId) throw new Error('app_id not found in token payload');
    } catch (e) {
      return Response.json({ error: `Could not parse API key as a JWT: ${e.message}` }, { status: 400 });
    }

    const BASE_URL = `https://api.base44.com/api/apps/${appId}`;
    const headers = {
      'Authorization': `Bearer ${key}`,
      'Content-Type': 'application/json',
    };

    // Step 1: Fetch all entity definitions
    const entitiesRes = await fetch(`${BASE_URL}/entities/`, { headers });
    if (!entitiesRes.ok) {
      const text = await entitiesRes.text();
      return Response.json({ error: `Failed to fetch entities (${entitiesRes.status}): ${text}` }, { status: 502 });
    }

    const entitiesData = await entitiesRes.json();
    // entitiesData may be an array of entity objects or { entities: [...] }
    const entityList = Array.isArray(entitiesData) ? entitiesData : (entitiesData.entities || entitiesData.data || []);

    if (!Array.isArray(entityList) || entityList.length === 0) {
      return Response.json({ entities: [], message: 'No entities found in this app.' });
    }

    const results = entityList.map((entity) => {
      const name = entity.name || entity.entity_name || entity.slug || 'Unknown';
      const rls = entity.rls || entity.access_rules || null;
      const properties = entity.properties || entity.schema?.properties || {};
      const fieldCount = Object.keys(properties).length;

      // Analyse RLS posture
      const issues = [];
      if (!rls) {
        issues.push({ severity: 'HIGH', message: 'No RLS rules found — entity may be fully public.' });
      } else {
        const ops = ['create', 'read', 'update', 'delete'];
        ops.forEach(op => {
          const rule = rls[op];
          if (rule === undefined || rule === null) {
            issues.push({ severity: 'MEDIUM', message: `No '${op}' rule defined — defaults may apply.` });
          } else if (typeof rule === 'object' && Object.keys(rule).length === 0) {
            issues.push({ severity: 'HIGH', message: `'${op}' rule is an empty object {} — anyone can perform this operation.` });
          }
        });

        // Check for admin-only enforcement
        const rlsStr = JSON.stringify(rls);
        const hasAdminCheck = rlsStr.includes('admin') || rlsStr.includes('role');
        const hasOwnerCheck = rlsStr.includes('created_by') || rlsStr.includes('user_id') || rlsStr.includes('owner');
        if (!hasAdminCheck && !hasOwnerCheck) {
          issues.push({ severity: 'MEDIUM', message: 'No role or ownership check detected in RLS rules.' });
        }
      }

      return { entity_name: name, rls: rls || null, fieldCount, issues };
    });

    return Response.json({ entities: results, appId, scannedAt: new Date().toISOString() });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});