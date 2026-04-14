import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

function analyzeRls(rls, entityName) {
  const issues = [];
  if (!rls) {
    issues.push({
      severity: 'HIGH',
      message: 'No RLS rules found — entity may be fully public.',
      description: `The "${entityName}" entity has no Row Level Security rules defined at all. This means any authenticated user (or even unauthenticated users if the app is public) can create, read, update, and delete any record. An attacker could dump all data, modify records, or delete everything.`
    });
    return issues;
  }

  const ops = ['create', 'read', 'update', 'delete'];
  const opDescriptions = {
    create: `Without a create rule, any user may be able to insert new records into "${entityName}". This could allow spam, data injection, or privilege escalation if the entity stores sensitive data.`,
    read: `Without a read rule, any user may be able to list and view all records in "${entityName}". If this entity contains private user data, it could be exposed to anyone.`,
    update: `Without an update rule, any user may be able to modify any record in "${entityName}". This could allow tampering with other users' data, changing statuses, or escalating privileges.`,
    delete: `Without a delete rule, any user may be able to delete any record in "${entityName}". This could lead to data loss or denial of service.`,
  };
  const emptyDescriptions = {
    create: `The create rule for "${entityName}" is an empty object {}, which acts as a wildcard — it matches every request. Any user (authenticated or not) can create records. Add a user_condition or ownership check to restrict who can create.`,
    read: `The read rule for "${entityName}" is an empty object {}, which means every record is visible to every user. If this entity contains private data, add conditions like ownership checks or role restrictions.`,
    update: `The update rule for "${entityName}" is an empty object {}, allowing any user to modify any record. This is a critical vulnerability — users can overwrite each other's data. Add ownership or role-based restrictions.`,
    delete: `The delete rule for "${entityName}" is an empty object {}, allowing any user to delete any record. This could lead to catastrophic data loss. Restrict deletions to record owners or admins.`,
  };

  ops.forEach(op => {
    const rule = rls[op];
    if (rule === undefined || rule === null) {
      issues.push({ severity: 'MEDIUM', message: `No '${op}' rule defined — defaults may apply.`, description: opDescriptions[op] });
    } else if (typeof rule === 'object' && Object.keys(rule).length === 0) {
      issues.push({ severity: 'HIGH', message: `'${op}' rule is an empty object {} — anyone can perform this operation.`, description: emptyDescriptions[op] });
    }
  });

  const rlsStr = JSON.stringify(rls);
  const hasAdminCheck = rlsStr.includes('admin') || rlsStr.includes('role');
  const hasOwnerCheck = rlsStr.includes('created_by') || rlsStr.includes('user_id') || rlsStr.includes('owner') || rlsStr.includes('user.email') || rlsStr.includes('user.id');
  if (!hasAdminCheck && !hasOwnerCheck) {
    issues.push({
      severity: 'MEDIUM',
      message: 'No role or ownership check detected in RLS rules.',
      description: `The RLS rules for "${entityName}" don't reference any user role (like "admin") or ownership field (like "created_by" or "user_id"). This means the rules may not distinguish between different users, potentially allowing any user to access any record.`
    });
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
  for (const item of entityList) {
    if (!item || typeof item !== 'object') continue;
    const schema = item.entity_schema || item;
    const name = item.entity_name || schema.name;
    if (!name) continue;
    const rls = schema.rls || null;
    const properties = schema.properties || {};
    const fieldCount = Object.keys(properties).length;
    const issues = analyzeRls(rls, name);
    results.push({ entity_name: name, rls, fieldCount, issues });
  }

  console.log(`[done] ${results.length} entities scanned for app ${appId}`);
  return Response.json({ entities: results, scannedAt: new Date().toISOString() });
}