import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Get comprehensive overview for a single MVP project.
 * Includes project details, map item count, and task stats.
 */
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { project_id } = await req.json();
    
    if (!project_id) {
      return Response.json({ error: 'project_id is required' }, { status: 400 });
    }

    // Load project
    const projects = await base44.entities.Project.filter({ id: project_id });
    const project = projects[0];
    
    if (!project) {
      return Response.json({ error: 'Project not found' }, { status: 404 });
    }

    // Get map items
    const mapItems = await base44.entities.MVPMapItem.filter({ project_id });
    
    // Get tasks
    const tasks = await base44.entities.Task.filter({ project_id });
    
    // Calculate task counts
    const taskCounts = {
      total: tasks.length,
      todo: tasks.filter(t => t.status === 'todo').length,
      in_progress: tasks.filter(t => t.status === 'in_progress').length,
      blocked: tasks.filter(t => t.status === 'blocked').length,
      done: tasks.filter(t => t.status === 'done').length,
    };

    // Find last activity
    let lastActivityAt = null;
    tasks.forEach(task => {
      const updated = task.updated_date;
      if (updated && (!lastActivityAt || updated > lastActivityAt)) {
        lastActivityAt = updated;
      }
    });

    return Response.json({
      project: {
        id: project.id,
        workspace_id: project.workspace_id,
        name: project.name,
        description: project.description,
        stage: project.stage,
        tags: project.tags || [],
        kind: project.kind,
        created_date: project.created_date,
        updated_date: project.updated_date,
        map_item_count: mapItems.length,
        task_counts: taskCounts,
        last_activity_at: lastActivityAt,
      }
    });

  } catch (error) {
    console.error('Error loading MVP project overview:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});