import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Recompute and update the lifecycle stage for an MVP project.
 * 
 * Stage rules:
 * - idea: No map items exist yet
 * - mapped: Has map items but no tasks
 * - tasks_generated: Has tasks but none are in_progress/blocked/done
 * - in_progress: Has active or completed tasks (< 80% done)
 * - launched: >= 80% of tasks are done
 * - archived: Manually set, never auto-changed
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
        action: 'refresh_stage'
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

    // Verify user has access to this workspace
    if (user.workspace_id && project.workspace_id !== user.workspace_id) {
      return Response.json({ error: 'Unauthorized: You do not have access to this project' }, { status: 403 });
    }

    // Skip if archived - respect manual override
    if (project.stage === 'archived') {
      return Response.json({ 
        project_id, 
        stage: 'archived',
        message: 'Archived projects are not auto-updated'
      });
    }

    // Only auto-manage MVPs
    if (project.kind !== 'mvp') {
      return Response.json({ 
        project_id, 
        stage: project.stage,
        message: 'Only MVP projects have auto-computed stages'
      });
    }

    // Count map items
    const mapItems = await base44.entities.MVPMapItem.filter({ project_id });
    const mapItemCount = mapItems.length;

    // Count and analyze tasks
    const tasks = await base44.entities.Task.filter({ project_id });
    const taskCount = tasks.length;
    const doneCount = tasks.filter(t => t.status === 'done').length;
    const activeCount = tasks.filter(t => 
      t.status === 'in_progress' || t.status === 'blocked'
    ).length;

    const doneRatio = taskCount > 0 ? doneCount / taskCount : 0;

    // Compute new stage
    let newStage;
    
    if (mapItemCount === 0) {
      // No map items -> idea
      newStage = 'idea';
    } else if (mapItemCount > 0 && taskCount === 0) {
      // Has map items but no tasks -> mapped
      newStage = 'mapped';
    } else if (taskCount > 0 && activeCount === 0 && doneCount === 0) {
      // Has tasks but none started -> tasks_generated
      newStage = 'tasks_generated';
    } else if (taskCount > 0 && doneRatio >= 0.8) {
      // 80% or more done -> launched
      newStage = 'launched';
    } else {
      // Has active or some done tasks -> in_progress
      newStage = 'in_progress';
    }

    // Update if changed
    if (newStage !== project.stage) {
      await base44.entities.Project.update(project_id, { stage: newStage });
    }

    return Response.json({
      project_id,
      stage: newStage,
      changed: newStage !== project.stage,
      stats: {
        map_items: mapItemCount,
        tasks: taskCount,
        done: doneCount,
        active: activeCount,
        done_ratio: doneRatio
      }
    });

  } catch (error) {
    console.error('Error refreshing MVP stage:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});