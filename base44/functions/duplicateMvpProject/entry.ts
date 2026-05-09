import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Duplicate an MVP project with all its map items and optionally tasks.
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
        action: 'duplicate_project'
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

    const { source_project_id, workspace_id, new_name, include_tasks = false } = await req.json();
    
    if (!source_project_id || !workspace_id) {
      return Response.json({ 
        error: 'source_project_id and workspace_id are required' 
      }, { status: 400 });
    }

    // 1. Load source project
    const sourceProjects = await base44.entities.Project.filter({ id: source_project_id });
    const sourceProject = sourceProjects[0];
    
    if (!sourceProject) {
      return Response.json({ error: 'Source project not found' }, { status: 404 });
    }

    // 2. Create new project
    const newProject = await base44.entities.Project.create({
      workspace_id,
      name: new_name || `${sourceProject.name} (copy)`,
      description: sourceProject.description,
      app_type: sourceProject.app_type,
      target_platform: sourceProject.target_platform,
      status: 'planning',
      kind: 'mvp',
      stage: 'idea',
      tags: sourceProject.tags || [],
      icon: sourceProject.icon,
      color: sourceProject.color
    });

    // 3. Copy MVP map items
    const sourceMapItems = await base44.entities.MVPMapItem.filter({ 
      project_id: source_project_id 
    });

    let copiedMapItemCount = 0;
    if (sourceMapItems.length > 0) {
      const newMapItems = sourceMapItems.map(item => ({
        project_id: newProject.id,
        type: item.type,
        title: item.title,
        description: item.description,
        priority: item.priority,
        group: item.group,
        order_index: item.order_index
      }));

      await base44.entities.MVPMapItem.bulkCreate(newMapItems);
      copiedMapItemCount = newMapItems.length;
    }

    // 4. Optionally copy tasks
    let copiedTaskCount = 0;
    if (include_tasks) {
      const sourceTasks = await base44.entities.Task.filter({ 
        project_id: source_project_id 
      });

      if (sourceTasks.length > 0) {
        const newTasks = sourceTasks.map(task => ({
          project_id: newProject.id,
          title: task.title,
          description: task.description,
          category: task.category,
          complexity: task.complexity,
          estimated_minutes: task.estimated_minutes,
          status: 'todo', // Reset status
          map_item_id: null // Clear old map item reference
        }));

        await base44.entities.Task.bulkCreate(newTasks);
        copiedTaskCount = newTasks.length;
      }
    }

    return Response.json({
      new_project_id: newProject.id,
      copied_map_item_count: copiedMapItemCount,
      copied_task_count: copiedTaskCount
    });

  } catch (error) {
    console.error('Error duplicating MVP:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});