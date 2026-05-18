import { createClientFromRequest } from 'npm:@base44/sdk@0.8.29';

// AI Recommender — analyzes a user's build description and surfaces top-matching
// APIPrompt, AgentKit, and MCPServer records from the database.
// Gated through checkAndDeductCredits (resources.recommend = 3 credits).

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Credit check
    try {
      const creditCheck = await base44.functions.invoke('checkAndDeductCredits', {
        tool: 'resources',
        action: 'recommend',
      });
      if (creditCheck?.data?.ok === false) {
        return Response.json(creditCheck.data, { status: 402 });
      }
    } catch (creditErr) {
      const status = creditErr?.response?.status;
      if (status === 402) {
        return Response.json(creditErr.response.data || { error: 'Insufficient credits' }, { status: 402 });
      }
      console.error('Credit check failed (failing open):', status, creditErr.message);
    }

    const body = await req.json().catch(() => ({}));
    const { description = '', platform = '', goal = '' } = body || {};

    if (!description.trim()) {
      return Response.json({ error: 'description is required' }, { status: 400 });
    }

    // Pull catalogs (cap to keep prompt small)
    const [apiPrompts, agentKits, mcpServers] = await Promise.all([
      base44.asServiceRole.entities.APIPrompt.list('-created_date', 200).catch(() => []),
      base44.asServiceRole.entities.AgentKit.list('-created_date', 200).catch(() => []),
      base44.asServiceRole.entities.MCPServer.list('-created_date', 200).catch(() => []),
    ]);

    const condense = (arr, fields) =>
      arr.map((r) => {
        const out = { id: r.id };
        for (const f of fields) {
          if (r[f] != null && r[f] !== '') {
            out[f] = Array.isArray(r[f]) ? r[f].slice(0, 6) : String(r[f]).slice(0, 240);
          }
        }
        return out;
      });

    const apiCatalog = condense(apiPrompts, ['title', 'description', 'category', 'tags']);
    const kitCatalog = condense(agentKits, ['name', 'description', 'category', 'tags']);
    const mcpCatalog = condense(mcpServers, ['name', 'description', 'category', 'tags']);

    if (apiCatalog.length === 0 && kitCatalog.length === 0 && mcpCatalog.length === 0) {
      return Response.json({
        api_prompts: [],
        agent_kits: [],
        mcp_servers: [],
        message: 'No resources in catalog yet.',
      });
    }

    const prompt = `You are a senior AI engineering advisor. A builder has described what they're building. Your job is to recommend the most relevant items from three internal catalogs: API Prompts, Agent Kits, and MCP Servers.

USER INPUT:
- What they're building: ${description}
- Platform: ${platform || '(not specified)'}
- Main goal: ${goal || '(not specified)'}

CATALOGS (each item has an "id" — return only ids from these lists):

API PROMPTS:
${JSON.stringify(apiCatalog).slice(0, 8000)}

AGENT KITS:
${JSON.stringify(kitCatalog).slice(0, 8000)}

MCP SERVERS:
${JSON.stringify(mcpCatalog).slice(0, 8000)}

RULES:
- Pick 3-5 most relevant ids from each catalog (fewer if there aren't strong matches).
- ONLY return ids that exist in the catalogs above. Never invent ids.
- Order by relevance (most relevant first).
- For each pick, include a one-sentence "reason" explaining why it fits this user's build.

Return JSON only.`;

    const result = await base44.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: {
        type: 'object',
        properties: {
          api_prompts: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                reason: { type: 'string' },
              },
              required: ['id'],
            },
          },
          agent_kits: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                reason: { type: 'string' },
              },
              required: ['id'],
            },
          },
          mcp_servers: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                reason: { type: 'string' },
              },
              required: ['id'],
            },
          },
        },
        required: ['api_prompts', 'agent_kits', 'mcp_servers'],
      },
    });

    // Validate ids and hydrate full records
    const apiMap = new Map(apiPrompts.map((r) => [r.id, r]));
    const kitMap = new Map(agentKits.map((r) => [r.id, r]));
    const mcpMap = new Map(mcpServers.map((r) => [r.id, r]));

    const hydrate = (picks, map) =>
      (picks || [])
        .filter((p) => p && map.has(p.id))
        .slice(0, 5)
        .map((p) => ({ ...map.get(p.id), _reason: p.reason || '' }));

    return Response.json({
      api_prompts: hydrate(result?.api_prompts, apiMap),
      agent_kits: hydrate(result?.agent_kits, kitMap),
      mcp_servers: hydrate(result?.mcp_servers, mcpMap),
    });
  } catch (error) {
    console.error('aiRecommend error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});