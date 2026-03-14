import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Get all MVP projects for a workspace with stats.
 */
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { workspace_id, search, stage, limit = 100 } = await req.json();
    
    if (!workspace_id) {
      return Response.json({ error: 'workspace_id is required' }, { status: 400 });
    }

    // Get all projects (MVPs) for workspace
    let projects = await base44.entities.Project.filter({ workspace_id });
    
    // Apply filters
    if (search && search.trim()) {
      const searchLower = search.toLowerCase();
      projects = projects.filter(p => 
        p.name.toLowerCase().includes(searchLower) ||
        (p.description && p.description.toLowerCase().includes(searchLower))
      );
    }
    
    if (stage && stage !== 'all') {
      projects = projects.filter(p => p.status === stage);
    }

    // Get stats for each project and auto-refresh stage
    const mvps = await Promise.all(projects.slice(0, limit).map(async (project) => {
      const [mapItems, tasks] = await Promise.all([
        base44.entities.MVPMapItem.filter({ project_id: project.id }),
        base44.entities.Task.filter({ project_id: project.id })
      ]);

      // Auto-refresh stage for this project
      if (project.kind === 'mvp' && project.stage !== 'archived') {
        try {
          await base44.functions.invoke('refreshMvpStage', { project_id: project.id });
        } catch (err) {
          console.error('Failed to refresh stage for', project.id, err);
        }
      }

      return {
        id: project.id,
        workspace_id: project.workspace_id,
        name: project.name,
        description: project.description,
        status: project.status,
        stage: project.stage,
        kind: project.kind,
        tags: project.tags || [],
        icon: project.icon,
        color: project.color,
        app_type: project.app_type,
        target_platform: project.target_platform,
        created_date: project.created_date,
        updated_date: project.updated_date,
        stats: {
          map_item_count: mapItems.length,
          task_count: tasks.length,
          todo_count: tasks.filter(t => t.status === 'todo').length,
          in_progress_count: tasks.filter(t => t.status === 'in_progress').length,
          done_count: tasks.filter(t => t.status === 'done').length,
        }
      };
    }));

    return Response.json({ mvps });

  } catch (error) {
    console.error('Error loading MVP vault:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});