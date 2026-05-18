import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const EXPORT_URL = 'https://kodeos.us/functions/exportEntityData';
const SYSTEM_FIELDS = ['id', 'created_date', 'updated_date', 'created_by', 'created_by_id'];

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

    const { entity, batchSize } = await req.json();

    if (!entity || typeof entity !== 'string') {
      return Response.json({ error: 'Missing or invalid "entity" parameter' }, { status: 400 });
    }

    const limit = batchSize || 100;
    let skip = 0;
    let totalMigrated = 0;
    let hasMore = true;
    let pageCount = 0;

    console.log(`[importFromKodeOS] Starting migration for entity: ${entity}, batchSize: ${limit}`);

    while (hasMore) {
      pageCount++;
      console.log(`[importFromKodeOS] Fetching page ${pageCount} (skip=${skip}, limit=${limit})`);

      const exportResponse = await fetch(EXPORT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-export-api-key': Deno.env.get('EXPORT_API_KEY') || '',
        },
        body: JSON.stringify({ entity, skip, limit }),
      });

      if (!exportResponse.ok) {
        const errorText = await exportResponse.text();
        console.error(`[importFromKodeOS] Export failed (status ${exportResponse.status}): ${errorText}`);
        return Response.json({
          error: `Failed to fetch from KodeOS: ${exportResponse.status}`,
          details: errorText,
          total_migrated: totalMigrated,
        }, { status: 502 });
      }

      const payload = await exportResponse.json();
      const records = payload?.records || payload?.data || [];
      hasMore = payload?.has_more === true;

      console.log(`[importFromKodeOS] Got ${records.length} records, has_more=${hasMore}`);

      if (records.length === 0) {
        break;
      }

      const cleaned = records.map(stripSystemFields);

      const entityClient = base44.asServiceRole.entities[entity];
      if (!entityClient) {
        return Response.json({
          error: `Local entity "${entity}" not found`,
          total_migrated: totalMigrated,
        }, { status: 400 });
      }

      if (typeof entityClient.bulkCreate === 'function') {
        await entityClient.bulkCreate(cleaned);
      } else if (typeof entityClient.createMany === 'function') {
        await entityClient.createMany(cleaned);
      } else {
        for (const record of cleaned) {
          await entityClient.create(record);
        }
      }

      totalMigrated += cleaned.length;
      skip += records.length;

      console.log(`[importFromKodeOS] Migrated batch. Total so far: ${totalMigrated}`);
    }

    console.log(`[importFromKodeOS] Done. Total migrated for ${entity}: ${totalMigrated}`);

    return Response.json({
      entity,
      total_migrated: totalMigrated,
      pages: pageCount,
    });
  } catch (error) {
    console.error('[importFromKodeOS] Error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});