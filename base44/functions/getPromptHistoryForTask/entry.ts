import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Retrieves the full prompt generation history for a task.
 * Returns all prompt instances ordered by creation date (newest first).
 */
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { task_id, limit = 50 } = await req.json();
    
    if (!task_id) {
      return Response.json({ error: 'task_id is required' }, { status: 400 });
    }

    // Fetch prompt history
    const items = await base44.entities.PromptInstance.filter(
      { task_id },
      '-created_date',
      limit
    );

    return Response.json({
      task_id,
      items: items.map(item => ({
        id: item.id,
        workspace_id: item.workspace_id,
        project_id: item.project_id,
        task_id: item.task_id,
        prompt_template_id: item.prompt_template_id,
        title: item.title,
        prompt_body: item.prompt_body,
        variables_used: item.variables_used || {},
        model_used: item.model_used || null,
        agent_name: item.agent_name || null,
        notes: item.notes || null,
        created_by: item.created_by || null,
        created_date: item.created_date
      }))
    });

  } catch (error) {
    console.error('Error fetching prompt history:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});