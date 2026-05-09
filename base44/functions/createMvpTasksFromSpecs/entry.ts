import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Create tasks from pre-approved task specifications.
 * Used after user reviews and edits the AI-generated preview.
 */
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Credit check (admin + pro = bypass, free = deduct)
    try {
      const creditCheck = await base44.functions.invoke('checkAndDeductCredits', {
        tool: 'mvp',
        action: 'create_mvp'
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

    const { project_id, tasks } = await req.json();
    
    if (!project_id) {
      return Response.json({ error: 'project_id is required' }, { status: 400 });
    }

    if (!tasks || !Array.isArray(tasks) || tasks.length === 0) {
      return Response.json({ error: 'tasks array is required and must not be empty' }, { status: 400 });
    }

    // Validate project exists
    const projects = await base44.entities.Project.filter({ id: project_id });
    const project = projects[0];
    
    if (!project) {
      return Response.json({ error: 'Project not found' }, { status: 404 });
    }

    // Create tasks
    const createdTasks = [];
    for (const task of tasks) {
      // Validate required fields
      if (!task.title || !task.description || !task.category || !task.priority) {
        continue; // Skip invalid tasks
      }

      const created = await base44.asServiceRole.entities.Task.create({
        project_id,
        map_item_id: task.map_item_id || null,
        title: String(task.title).slice(0, 200),
        description: String(task.description).slice(0, 5000),
        category: task.category,
        status: 'todo',
        complexity: task.priority === 'high' ? 'l' : task.priority === 'low' ? 's' : 'm',
        estimated_minutes: task.category === 'spec' || task.category === 'qa' ? 45 : 90
      });
      
      createdTasks.push(created);
    }

    // Auto-refresh stage after creating tasks
    try {
      await base44.functions.invoke('refreshMvpStage', { project_id });
    } catch (err) {
      console.error('Failed to refresh stage:', err);
    }

    return Response.json({
      project_id,
      created_task_ids: createdTasks.map(t => t.id),
      created_count: createdTasks.length
    });

  } catch (error) {
    console.error('Error creating tasks from specs:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});