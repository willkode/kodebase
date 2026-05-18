import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const EXPORT_URL = 'https://kodeos.us/functions/exportEntityData';
const ALLOWED_ENTITIES = ['Prompt', 'AgentKit', 'AIAgentKit', 'MCPServer', 'AppStarterKit'];
const SYSTEM_FIELDS = ['id', 'created_date', 'updated_date', 'created_by'];

function stripSystemFields(record) {
  const cleaned = { ...record };
  for (const field of SYSTEM_FIELDS) {
    delete cleaned[field];
  }
  return cleaned;
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const { entity } = await req.json();

    if (!entity || typeof entity !== 'string') {
      return Response.json({ error: 'Missing or invalid "entity" parameter' }, { status: 400 });
    }

    if (!ALLOWED_ENTITIES.includes(entity)) {
      return Response.json({
        error: `Entity "${entity}" not allowed. Must be one of: ${ALLOWED_ENTITIES.join(', ')}`,
      }, { status: 400 });
    }

    const apiKey = Deno.env.get('KODEOS_EXPORT_API_KEY');
    if (!apiKey) {
      return Response.json({ error: 'KODEOS_EXPORT_API_KEY secret is not set' }, { status: 500 });
    }

    const entityClient = base44.asServiceRole.entities[entity];
    if (!entityClient) {
      return Response.json({ error: `Local entity "${entity}" not found` }, { status: 400 });
    }

    const limit = 100;
    let skip = 0;
    let migrated = 0;
    let hasMore = true;

    console.log(`[migrateFromKodeOS] Starting migration for entity: ${entity}`);

    while (hasMore) {
      console.log(`[migrateFromKodeOS] Fetching skip=${skip}, limit=${limit}`);

      const exportResponse = await fetch(EXPORT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({ entity, skip, limit }),
      });

      if (!exportResponse.ok) {
        const errorText = await exportResponse.text();
        console.error(`[migrateFromKodeOS] Export failed (status ${exportResponse.status}): ${errorText}`);
        return Response.json({
          error: `Failed to fetch from KodeOS: ${exportResponse.status}`,
          details: errorText,
          migrated,
          entity,
        }, { status: 502 });
      }

      const payload = await exportResponse.json();
      const records = Array.isArray(payload?.records) ? payload.records : [];
      hasMore = payload?.has_more === true;

      console.log(`[migrateFromKodeOS] Got ${records.length} records, has_more=${hasMore}`);

      if (records.length > 0) {
        const cleaned = records.map(stripSystemFields);
        await entityClient.bulkCreate(cleaned);
        migrated += cleaned.length;
        skip += records.length;
        console.log(`[migrateFromKodeOS] Migrated batch. Total so far: ${migrated}`);
      } else {
        break;
      }
    }

    console.log(`[migrateFromKodeOS] Done. Total migrated for ${entity}: ${migrated}`);

    return Response.json({ migrated, entity });
  } catch (error) {
    console.error('[migrateFromKodeOS] Error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});