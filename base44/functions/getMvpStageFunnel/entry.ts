import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Get MVP stage funnel stats for a workspace.
 * Returns count of MVPs in each lifecycle stage.
 */
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { workspace_id } = await req.json();
    
    if (!workspace_id) {
      return Response.json({ error: 'workspace_id is required' }, { status: 400 });
    }

    // Stage configuration with canonical order
    const STAGE_CONFIG = [
      { stage: 'idea', label: 'Idea', order: 1, color: 'bg-gray-500' },
      { stage: 'mapped', label: 'Mapped', order: 2, color: 'bg-blue-500' },
      { stage: 'tasks_generated', label: 'Tasks Generated', order: 3, color: 'bg-cyan-500' },
      { stage: 'in_progress', label: 'In Progress', order: 4, color: 'bg-purple-500' },
      { stage: 'launched', label: 'Launched', order: 5, color: 'bg-green-500' },
      { stage: 'archived', label: 'Archived', order: 6, color: 'bg-gray-400' },
    ];

    // Get all MVP projects for workspace
    const projects = await base44.entities.Project.filter({ 
      workspace_id,
      kind: 'mvp'
    });

    // Count by stage
    const stageCounts = {};
    projects.forEach(project => {
      const stage = project.stage || 'idea';
      stageCounts[stage] = (stageCounts[stage] || 0) + 1;
    });

    // Build stages array with counts
    const stages = STAGE_CONFIG.map(cfg => ({
      stage: cfg.stage,
      label: cfg.label,
      order: cfg.order,
      color: cfg.color,
      count: stageCounts[cfg.stage] || 0
    }));

    const total = stages.reduce((sum, s) => sum + s.count, 0);

    return Response.json({
      workspace_id,
      total,
      stages
    });

  } catch (error) {
    console.error('Error loading MVP stage funnel:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});