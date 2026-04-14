import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

function analyzeRls(rls) {
  const issues = [];
  if (!rls) {
    issues.push({ severity: 'HIGH', message: 'No RLS rules found — entity may be fully public.' });
    return issues;
  }

  const ops = ['create', 'read', 'update', 'delete'];
  ops.forEach(op => {
    const rule = rls[op];
    if (rule === undefined || rule === null) {
      issues.push({ severity: 'MEDIUM', message: `No '${op}' rule defined — defaults may apply.` });
    } else if (typeof rule === 'object' && Object.keys(rule).length === 0) {
      issues.push({ severity: 'HIGH', message: `'${op}' rule is an empty object {} — anyone can perform this operation.` });
    }
  });

  const rlsStr = JSON.stringify(rls);
  const hasAdminCheck = rlsStr.includes('admin') || rlsStr.includes('role');
  const hasOwnerCheck = rlsStr.includes('created_by') || rlsStr.includes('user_id') || rlsStr.includes('owner') || rlsStr.includes('user.email') || rlsStr.includes('user.id');
  if (!hasAdminCheck && !hasOwnerCheck) {
    issues.push({ severity: 'MEDIUM', message: 'No role or ownership check detected in RLS rules.' });
  }

  return issues;
}

const BASE44_SERVER = 'https://app.base44.com';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const { apiKey, appId, serverUrl } = body;

    if (!apiKey || !appId) {
      return Response.json({ error: 'apiKey and appId are required.' }, { status: 400 });
    }

    // Always use the Base44 API server, not the frontend origin
    const server = BASE44_SERVER;

    const url = `${server}/api/apps/${appId}/entity-schemas`;
    console.log(`[fetch] ${url}`);

    const res = await fetch(url, {
      headers: {
        'api_key': apiKey,
        'Content-Type': 'application/json',
      }
    });

    console.log(`[status] ${res.status}`);

    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      const msg = errBody.message || errBody.detail || `Status ${res.status}`;
      return Response.json({
        error: `Could not retrieve schemas: ${msg}. Please verify your App ID and API key.`
      }, { status: 400 });
    }

    const data = await res.json();
    return buildResult(data, appId);

  } catch (error) {
    console.log(`[fatal] ${error.message}`);
    return Response.json({ error: error.message }, { status: 500 });
  }
});

function buildResult(data, appId) {
  // Handle various response shapes
  let entityList = [];
  if (Array.isArray(data)) {
    entityList = data;
  } else if (data && typeof data === 'object') {
    if (Array.isArray(data.entities)) entityList = data.entities;
    else if (Array.isArray(data.schemas)) entityList = data.schemas;
    else entityList = Object.values(data);
  }

  const results = [];
  for (const schema of entityList) {
    if (!schema || typeof schema !== 'object' || !schema.name) continue;
    const rls = schema.rls || null;
    const properties = schema.properties || {};
    const fieldCount = Object.keys(properties).length;
    const issues = analyzeRls(rls);
    results.push({ entity_name: schema.name, rls, fieldCount, issues });
  }

  console.log(`[done] ${results.length} entities scanned for app ${appId}`);
  return Response.json({ entities: results, scannedAt: new Date().toISOString() });
}