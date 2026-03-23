import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Get context for reviewing and improving a prompt template.
 * Includes template, stats, and sample feedback.
 */
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { template_id, sample_size = 20 } = await req.json();
    
    if (!template_id) {
      return Response.json({ error: 'template_id is required' }, { status: 400 });
    }

    // Get template
    const templates = await base44.entities.PromptTemplate.filter({ id: template_id });
    const template = templates[0];
    
    if (!template) {
      return Response.json({ error: 'Template not found' }, { status: 404 });
    }

    // Get stats from getPromptTemplateStats
    const statsResponse = await base44.functions.invoke('getPromptTemplateStats', {
      workspace_id: template.workspace_id
    });
    
    const templateStats = statsResponse.data.templates.find(t => t.template_id === template_id);
    
    const stats = {
      total_uses: templateStats?.total_uses || 0,
      avg_rating: templateStats?.avg_rating,
      rated_count: templateStats?.rated_count || 0,
      worked_well_ratio: templateStats?.worked_well_ratio || 0,
      worked_poorly_ratio: templateStats?.worked_poorly_ratio || 0,
      notes_count: templateStats?.notes_count || 0,
      last_used_at: templateStats?.last_used_at
    };

    // Get sample prompt instances with feedback
    const allInstances = await base44.entities.PromptInstance.filter({
      prompt_template_id: template_id
    });

    // Filter instances with any feedback and sort by created_date descending
    const instancesWithFeedback = allInstances
      .filter(i => i.rating !== null || i.worked_well !== null || (i.notes && i.notes.trim() !== ''))
      .sort((a, b) => new Date(b.created_date) - new Date(a.created_date))
      .slice(0, sample_size);

    const samples = instancesWithFeedback.map(instance => ({
      instance_id: instance.id,
      created_at: instance.created_date,
      model: instance.model,
      rating: instance.rating,
      worked_well: instance.worked_well,
      reason: instance.reason,
      notes: instance.notes
    }));

    return Response.json({
      template: {
        id: template.id,
        workspace_id: template.workspace_id,
        name: template.name,
        use_case: template.use_case,
        target_tool: template.target_tool,
        template_body: template.template_body
      },
      stats,
      samples
    });

  } catch (error) {
    console.error('Error getting template review context:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});