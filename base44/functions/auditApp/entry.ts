import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

function analyzeRls(rls, entityName, properties) {
  const issues = [];
  const props = properties || {};
  const propNames = Object.keys(props);
  const rlsStr = rls ? JSON.stringify(rls) : '';

  // ── Helper detectors ──
  const hasAdminCheck = rlsStr.includes('admin') || (rlsStr.includes('"role"') && rlsStr.includes('user_condition'));
  const hasOwnerCheck = rlsStr.includes('created_by') || rlsStr.includes('user_id') || rlsStr.includes('owner_id') || rlsStr.includes('user.email') || rlsStr.includes('user.id') || rlsStr.includes('{{user.email}}') || rlsStr.includes('{{user.id}}');
  const hasTenantScope = rlsStr.includes('workspace_id') || rlsStr.includes('org_id') || rlsStr.includes('organization_id') || rlsStr.includes('account_id') || rlsStr.includes('tenant_id') || rlsStr.includes('company_id');
  const hasTeamScope = rlsStr.includes('team_id');

  // Detect sensitive field patterns
  const sensitivePatterns = ['password', 'secret', 'token', 'api_key', 'ssn', 'social_security', 'credit_card', 'card_number', 'bank', 'salary', 'income', 'payment'];
  const privatePatterns = ['email', 'phone', 'address', 'dob', 'date_of_birth', 'notes', 'internal', 'private'];
  const roleFields = ['role', 'is_admin', 'permissions', 'access_level', 'privilege'];
  const ownerFields = ['owner_id', 'user_id', 'created_by', 'assigned_to', 'account_id', 'workspace_id', 'org_id', 'organization_id', 'tenant_id', 'company_id', 'team_id'];

  const hasSensitiveFields = propNames.some(p => sensitivePatterns.some(s => p.toLowerCase().includes(s)));
  const hasPrivateFields = propNames.some(p => privatePatterns.some(s => p.toLowerCase().includes(s)));
  const hasRoleField = propNames.some(p => roleFields.some(s => p.toLowerCase().includes(s)));
  const hasOwnerField = propNames.some(p => ownerFields.some(s => p.toLowerCase() === s || p.toLowerCase().includes(s)));
  const hasTenantField = propNames.some(p => ['workspace_id', 'org_id', 'organization_id', 'account_id', 'tenant_id', 'company_id'].some(s => p.toLowerCase() === s));
  const hasStatusField = propNames.some(p => ['status', 'state', 'stage'].includes(p.toLowerCase()));

  // Determine entity intent from name patterns
  const nameLower = entityName.toLowerCase();
  const looksLikeUserData = nameLower.includes('user') || nameLower.includes('profile') || nameLower.includes('account') || nameLower.includes('member');
  const looksLikeFinancial = nameLower.includes('order') || nameLower.includes('payment') || nameLower.includes('invoice') || nameLower.includes('transaction') || nameLower.includes('subscription') || nameLower.includes('billing');
  const looksLikeInternal = nameLower.includes('log') || nameLower.includes('audit') || nameLower.includes('event') || nameLower.includes('activity') || nameLower.includes('security');
  const looksLikeJoinTable = nameLower.includes('member') || nameLower.includes('membership') || nameLower.includes('invitation') || nameLower.includes('invite') || nameLower.includes('participant');
  const looksLikeMultiTenant = hasTenantField || nameLower.includes('workspace') || nameLower.includes('organization') || nameLower.includes('company');

  // ══════════════════════════════════════
  // A. NO RLS AT ALL
  // ══════════════════════════════════════
  if (!rls) {
    issues.push({
      severity: 'HIGH',
      category: 'RLS',
      message: 'No RLS rules defined — entity is fully open.',
      description: `"${entityName}" has zero RLS rules. Any authenticated user (or unauthenticated if the app is public) can create, read, update, and delete every record. An attacker could dump all data, modify records, or wipe the table.`,
      abuse: 'Direct API calls to list, update, or delete any record without restriction.',
      fix: 'Add RLS rules with ownership checks (created_by or user_id) and role-based admin access.'
    });
    // Still run remaining checks for field-level concerns
  }

  // ══════════════════════════════════════
  // B. PER-OPERATION CHECKS
  // ══════════════════════════════════════
  const ops = ['create', 'read', 'update', 'delete'];
  if (rls) {
    ops.forEach(op => {
      const rule = rls[op];
      if (rule === undefined || rule === null) {
        issues.push({
          severity: op === 'read' ? 'MEDIUM' : 'HIGH',
          category: 'CRUD',
          message: `No '${op}' rule defined — platform defaults apply.`,
          description: `Without an explicit ${op} rule, the platform's default behavior controls access. This is risky because defaults may be more permissive than intended. Always define explicit rules for every CRUD operation.`,
          fix: `Add an explicit "${op}" rule to the RLS configuration.`
        });
      } else if (typeof rule === 'object' && Object.keys(rule).length === 0) {
        const sev = (op === 'update' || op === 'delete') ? 'HIGH' : (op === 'create' ? 'HIGH' : 'MEDIUM');
        issues.push({
          severity: sev,
          category: 'CRUD',
          message: `'${op}' rule is an empty object {} — unrestricted access.`,
          description: `The ${op} rule is {}, which matches every request. Any user can ${op} any record. ${op === 'read' ? 'All data is exposed to every user.' : op === 'create' ? 'Anyone can inject records.' : op === 'update' ? 'Anyone can modify any record, including changing ownership or role fields.' : 'Anyone can delete any record, risking data loss.'}`,
          abuse: `Call the ${op} API endpoint directly to ${op === 'read' ? 'list all records' : op === 'create' ? 'flood the table with fake data' : op === 'update' ? 'overwrite other users\' data' : 'delete critical records'}.`,
          fix: `Add ownership or role checks to the "${op}" rule.`
        });
      }
    });
  }

  // ══════════════════════════════════════
  // C. OWNERSHIP MODEL
  // ══════════════════════════════════════
  if (rls && !hasOwnerCheck && !hasAdminCheck) {
    issues.push({
      severity: 'MEDIUM',
      category: 'Ownership',
      message: 'No ownership or role enforcement detected in any RLS rule.',
      description: `None of the RLS rules for "${entityName}" reference a user identifier (created_by, user_id, {{user.email}}, {{user.id}}) or a role check (user_condition with role). The rules cannot distinguish between users, so any authenticated user may access any record.`,
      fix: 'Add ownership checks (e.g. "created_by": "{{user.email}}") or role conditions (e.g. "user_condition": {"role": "admin"}).'
    });
  }
  if (rls && hasOwnerField && !hasOwnerCheck) {
    const ownerFieldsFound = propNames.filter(p => ownerFields.some(s => p.toLowerCase() === s || p.toLowerCase().includes(s)));
    issues.push({
      severity: 'HIGH',
      category: 'Ownership',
      message: `Entity has ownership fields (${ownerFieldsFound.join(', ')}) but RLS does not enforce them.`,
      description: `"${entityName}" has fields that look like ownership identifiers (${ownerFieldsFound.join(', ')}), but the RLS rules never reference these fields. This means the ownership model exists in the schema but is not actually enforced — any user can access any record regardless of who owns it.`,
      abuse: 'Query the API to read, update, or delete records belonging to other users.',
      fix: `Add RLS conditions that check these ownership fields against the current user (e.g. "data.${ownerFieldsFound[0]}": "{{user.id}}").`
    });
  }

  // ══════════════════════════════════════
  // D. TENANT ISOLATION
  // ══════════════════════════════════════
  if (looksLikeMultiTenant && !hasTenantScope && rls) {
    issues.push({
      severity: 'HIGH',
      category: 'Tenant Isolation',
      message: 'Multi-tenant entity without tenant scoping in RLS.',
      description: `"${entityName}" appears to be a multi-tenant entity (has tenant/workspace/org fields or name suggests it), but the RLS rules do not filter by any tenant identifier. Users from one tenant could read or modify another tenant's data.`,
      abuse: 'A user from Tenant A can list all records, including those belonging to Tenant B, by calling the API directly.',
      fix: 'Add tenant-scoped conditions like "data.workspace_id": "{{user.data.workspace_id}}" to all CRUD rules.'
    });
  }
  if (hasTenantField && rls) {
    // Check if tenant field is in update rules — users shouldn't be able to change it
    const updateRule = rls.update;
    if (updateRule && typeof updateRule === 'object' && Object.keys(updateRule).length > 0) {
      const updateStr = JSON.stringify(updateRule);
      const tenantFieldNames = propNames.filter(p => ['workspace_id', 'org_id', 'organization_id', 'account_id', 'tenant_id', 'company_id'].includes(p.toLowerCase()));
      // If update is allowed but doesn't specifically prevent tenant field changes, flag it
      if (tenantFieldNames.length > 0 && !updateStr.includes('tenant') && !updateStr.includes('workspace') && !updateStr.includes('org_id')) {
        issues.push({
          severity: 'MEDIUM',
          category: 'Tenant Isolation',
          message: `Tenant field (${tenantFieldNames.join(', ')}) may be editable via update.`,
          description: `Users who can update records in "${entityName}" might be able to change the tenant/workspace ID to move records between tenants. This could cause data to leak across security boundaries.`,
          abuse: 'Update a record\'s workspace_id to another tenant\'s ID to transfer ownership or gain cross-tenant access.',
          fix: 'Ensure the update rule prevents changes to tenant-scoping fields, or use backend logic to strip those fields from update payloads.'
        });
      }
    }
  }

  // ══════════════════════════════════════
  // E. ROLE FIELD PROTECTION
  // ══════════════════════════════════════
  if (hasRoleField) {
    const roleFieldsFound = propNames.filter(p => roleFields.some(s => p.toLowerCase().includes(s)));
    // Check if update allows modifying role fields
    if (rls && rls.update) {
      const updateStr = JSON.stringify(rls.update);
      const adminOnly = updateStr.includes('"admin"') && updateStr.includes('user_condition');
      if (!adminOnly) {
        issues.push({
          severity: 'HIGH',
          category: 'Privilege Escalation',
          message: `Role/permission fields (${roleFieldsFound.join(', ')}) may be self-editable.`,
          description: `"${entityName}" contains role or permission fields (${roleFieldsFound.join(', ')}). The update rule does not appear to restrict these fields to admin-only access. A user could potentially promote themselves to admin or grant themselves elevated permissions.`,
          abuse: 'Call the update API to set your own role to "admin" and gain full access to the system.',
          fix: 'Restrict update access to admin-only for entities containing role fields, or use backend validation to prevent role field changes by non-admins.'
        });
      }
    }
    if (rls && rls.create) {
      const createStr = JSON.stringify(rls.create);
      const adminOnly = createStr.includes('"admin"') && createStr.includes('user_condition');
      if (!adminOnly) {
        issues.push({
          severity: 'MEDIUM',
          category: 'Privilege Escalation',
          message: `Users may be able to create records with elevated role values.`,
          description: `"${entityName}" has role/permission fields and the create rule is not admin-only. Users might be able to create records with a role set to "admin" or other privileged values.`,
          fix: 'Restrict create to admins, or use backend validation to force safe default role values.'
        });
      }
    }
  }

  // ══════════════════════════════════════
  // F. SENSITIVE DATA EXPOSURE
  // ══════════════════════════════════════
  if (hasSensitiveFields) {
    const found = propNames.filter(p => sensitivePatterns.some(s => p.toLowerCase().includes(s)));
    const readRule = rls?.read;
    const isReadOpen = !readRule || (typeof readRule === 'object' && Object.keys(readRule).length === 0);
    if (isReadOpen) {
      issues.push({
        severity: 'HIGH',
        category: 'Sensitive Data',
        message: `Sensitive fields (${found.join(', ')}) are exposed — read access is unrestricted.`,
        description: `"${entityName}" contains fields that appear to hold sensitive data (${found.join(', ')}), but read access is open to all users. This data could be exfiltrated by any authenticated user.`,
        abuse: 'List all records via API to harvest sensitive data like tokens, API keys, financial info, or personal identifiers.',
        fix: 'Restrict read access to record owners and admins only.'
      });
    }
  }
  if (hasPrivateFields && rls) {
    const found = propNames.filter(p => privatePatterns.some(s => p.toLowerCase().includes(s)));
    const readRule = rls.read;
    const isReadOpen = !readRule || (typeof readRule === 'object' && Object.keys(readRule).length === 0);
    if (isReadOpen && !hasOwnerCheck) {
      issues.push({
        severity: 'MEDIUM',
        category: 'Sensitive Data',
        message: `Private fields (${found.join(', ')}) may be visible to all users.`,
        description: `"${entityName}" has fields that typically contain private information (${found.join(', ')}). Without ownership-based read restrictions, these could be visible to any user.`,
        fix: 'Add ownership checks to read rules so users only see their own private data.'
      });
    }
  }

  // ══════════════════════════════════════
  // G. FINANCIAL / ORDER DATA
  // ══════════════════════════════════════
  if (looksLikeFinancial && rls) {
    const deleteRule = rls.delete;
    const isDeleteOpen = !deleteRule || (typeof deleteRule === 'object' && Object.keys(deleteRule).length === 0);
    if (isDeleteOpen) {
      issues.push({
        severity: 'HIGH',
        category: 'CRUD',
        message: 'Financial/order entity has unrestricted delete access.',
        description: `"${entityName}" appears to store financial data (orders, payments, invoices). Delete access is unrestricted, meaning any user could delete transaction records, destroying financial audit trails.`,
        abuse: 'Delete payment or order records to hide transactions or disrupt accounting.',
        fix: 'Restrict delete to admins only, or disable delete entirely for financial records.'
      });
    }
    const updateRule = rls.update;
    if (updateRule && typeof updateRule === 'object' && Object.keys(updateRule).length === 0) {
      issues.push({
        severity: 'HIGH',
        category: 'CRUD',
        message: 'Financial/order entity has unrestricted update access.',
        description: `"${entityName}" stores financial data but anyone can update any record. Users could change amounts, statuses, or ownership of orders/payments.`,
        abuse: 'Modify order amounts, change payment statuses, or reassign transactions.',
        fix: 'Restrict updates to record owners and admins with specific field protections.'
      });
    }
  }

  // ══════════════════════════════════════
  // H. AUDIT / LOG PROTECTION
  // ══════════════════════════════════════
  if (looksLikeInternal && rls) {
    const canUpdate = rls.update && (typeof rls.update !== 'object' || Object.keys(rls.update).length === 0 || !JSON.stringify(rls.update).includes('admin'));
    const canDelete = rls.delete && (typeof rls.delete !== 'object' || Object.keys(rls.delete).length === 0 || !JSON.stringify(rls.delete).includes('admin'));
    if (canUpdate || canDelete) {
      issues.push({
        severity: 'HIGH',
        category: 'Audit Integrity',
        message: 'Audit/log entity can be modified or deleted by non-admins.',
        description: `"${entityName}" appears to be an audit log or activity record. If non-admin users can update or delete these records, they could tamper with audit trails to hide malicious activity.`,
        abuse: 'Delete or modify log entries to cover tracks after unauthorized access.',
        fix: 'Make audit/log entities read-only for non-admins. Only admins should be able to manage log records, and ideally logs should be append-only.'
      });
    }
  }

  // ══════════════════════════════════════
  // I. JOIN TABLE / MEMBERSHIP RISKS
  // ══════════════════════════════════════
  if (looksLikeJoinTable && rls) {
    const createRule = rls.create;
    const createStr = createRule ? JSON.stringify(createRule) : '';
    if (createRule && typeof createRule === 'object' && Object.keys(createRule).length === 0) {
      issues.push({
        severity: 'HIGH',
        category: 'Relationship Leak',
        message: 'Membership/join table has unrestricted create — users can add themselves anywhere.',
        description: `"${entityName}" looks like a membership or join table. With unrestricted create access, any user can add themselves as a member of any group, workspace, or team, bypassing invitation flows.`,
        abuse: 'Create a membership record linking yourself to any workspace or team to gain unauthorized access.',
        fix: 'Restrict create to admins or the entity owner. Use backend logic for invitation-based membership flows.'
      });
    }
    if (!hasOwnerCheck && !hasTenantScope) {
      issues.push({
        severity: 'MEDIUM',
        category: 'Relationship Leak',
        message: 'Membership/join table lacks ownership or tenant scoping.',
        description: `"${entityName}" is a join/membership table without ownership or tenant restrictions in RLS. Users may be able to read all membership records across the system, revealing who belongs to which groups.`,
        fix: 'Scope read access to only memberships where the current user is a participant or belongs to the same tenant.'
      });
    }
  }

  // ══════════════════════════════════════
  // J. WRITE-ONLY ADMIN PATTERNS
  // ══════════════════════════════════════
  if (rls) {
    const writeOps = ['create', 'update', 'delete'];
    const adminOnlyWrite = writeOps.every(op => {
      const rule = rls[op];
      if (!rule) return false;
      const s = JSON.stringify(rule);
      return s.includes('"admin"') && s.includes('user_condition');
    });
    const readRule = rls.read;
    const isReadOpen = readRule && typeof readRule === 'object' && Object.keys(readRule).length === 0;
    if (adminOnlyWrite && isReadOpen) {
      issues.push({
        severity: 'LOW',
        category: 'Access Pattern',
        message: 'Admin-only writes with fully public reads — verify this is intentional.',
        description: `"${entityName}" restricts create/update/delete to admins but allows anyone to read all records. This is a valid pattern for public content (e.g. blog posts, announcements), but verify that no sensitive admin-only data is stored in this entity.`,
        fix: 'If this entity contains any internal or sensitive fields, add read restrictions. If it is public content, this pattern is acceptable.'
      });
    }
  }

  // ══════════════════════════════════════
  // K. STATUS FIELD WITHOUT PROTECTION
  // ══════════════════════════════════════
  if (hasStatusField && rls && rls.update) {
    const updateStr = JSON.stringify(rls.update);
    const adminOnly = updateStr.includes('"admin"') && updateStr.includes('user_condition');
    if (!adminOnly && !hasOwnerCheck) {
      issues.push({
        severity: 'MEDIUM',
        category: 'CRUD',
        message: 'Status field may be editable by any user.',
        description: `"${entityName}" has a status/state field and the update rule does not restrict to owners or admins. Any user could change the status of any record (e.g. marking orders as "paid", approving their own requests).`,
        abuse: 'Update the status field of another user\'s record to bypass approval workflows.',
        fix: 'Restrict updates to record owners and admins, or use backend validation for status transitions.'
      });
    }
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
  let totalHigh = 0;
  let totalMed = 0;
  let totalLow = 0;

  for (const item of entityList) {
    if (!item || typeof item !== 'object') continue;
    const schema = item.entity_schema || item;
    const name = item.entity_name || schema.name;
    if (!name) continue;
    const rls = schema.rls || null;
    const properties = schema.properties || {};
    const fieldCount = Object.keys(properties).length;
    const issues = analyzeRls(rls, name, properties);

    // Compute per-entity summary
    const high = issues.filter(i => i.severity === 'HIGH').length;
    const med = issues.filter(i => i.severity === 'MEDIUM').length;
    const low = issues.filter(i => i.severity === 'LOW').length;
    totalHigh += high;
    totalMed += med;
    totalLow += low;

    // Determine categories present
    const categories = [...new Set(issues.map(i => i.category).filter(Boolean))];

    // Determine overall entity verdict
    let verdict = 'SECURE';
    if (high > 0) verdict = 'CRITICAL';
    else if (med > 0) verdict = 'NEEDS REVIEW';
    else if (low > 0) verdict = 'ACCEPTABLE';

    results.push({
      entity_name: name,
      rls,
      fieldCount,
      issues,
      summary: { high, med, low, verdict, categories }
    });
  }

  // Overall posture
  let posture = 'Secure';
  if (totalHigh > 0) posture = 'Unsafe — critical issues found';
  else if (totalMed > 0) posture = 'Needs fixes before production';
  else if (totalLow > 0) posture = 'Mostly safe — minor items to review';

  console.log(`[done] ${results.length} entities scanned for app ${appId} — ${totalHigh} HIGH, ${totalMed} MED, ${totalLow} LOW`);
  return Response.json({
    entities: results,
    scannedAt: new Date().toISOString(),
    overallPosture: posture,
    totals: { high: totalHigh, med: totalMed, low: totalLow, clean: results.filter(e => e.issues.length === 0).length, total: results.length }
  });
}