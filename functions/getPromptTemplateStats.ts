import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Get aggregated stats for prompt templates in a workspace.
 */
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { workspace_id, limit = 50 } = await req.json();
    
    if (!workspace_id) {
      return Response.json({ error: 'workspace_id is required' }, { status: 400 });
    }

    // Get all templates for this workspace
    const templates = await base44.entities.PromptTemplate.filter({ workspace_id });

    // Get all prompt instances for these templates
    const templateIds = templates.map(t => t.id);
    const allInstances = templateIds.length > 0 
      ? await base44.entities.PromptInstance.list()
      : [];

    // Filter instances by template IDs
    const instances = allInstances.filter(i => templateIds.includes(i.prompt_template_id));

    // Aggregate stats per template
    const stats = templates.map(template => {
      const templateInstances = instances.filter(i => i.prompt_template_id === template.id);
      
      const totalUses = templateInstances.length;
      const ratings = templateInstances.filter(i => i.rating !== null && i.rating !== undefined).map(i => i.rating);
      const ratedCount = ratings.length;
      const avgRating = ratedCount > 0 ? ratings.reduce((sum, r) => sum + r, 0) / ratedCount : null;
      
      const workedWellTrue = templateInstances.filter(i => i.worked_well === true).length;
      const workedWellFalse = templateInstances.filter(i => i.worked_well === false).length;
      const workedWellRatio = totalUses > 0 ? workedWellTrue / totalUses : 0;
      const workedPoorlyRatio = totalUses > 0 ? workedWellFalse / totalUses : 0;
      
      const notesCount = templateInstances.filter(i => i.notes && i.notes.trim() !== '').length;
      
      const lastUsedAt = templateInstances.length > 0 
        ? new Date(Math.max(...templateInstances.map(i => new Date(i.created_date).getTime()))).toISOString()
        : null;

      return {
        template_id: template.id,
        name: template.name,
        use_case: template.use_case,
        target_tool: template.target_tool,
        total_uses: totalUses,
        avg_rating: avgRating,
        rated_count: ratedCount,
        worked_well_ratio: workedWellRatio,
        worked_poorly_ratio: workedPoorlyRatio,
        notes_count: notesCount,
        last_used_at: lastUsedAt
      };
    });

    // Sort by total uses descending
    stats.sort((a, b) => b.total_uses - a.total_uses);

    // Apply limit
    const limitedStats = stats.slice(0, limit);

    return Response.json({ templates: limitedStats });

  } catch (error) {
    console.error('Error fetching prompt template stats:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});