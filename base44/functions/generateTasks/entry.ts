import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * AI-powered MVP task generator.
 * Converts MVP map items into actionable implementation tasks.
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
        action: 'generate_tasks'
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

    const { project_id, mode = 'create', max_tasks = 50 } = await req.json();
    
    if (!project_id) {
      return Response.json({ error: 'project_id is required' }, { status: 400 });
    }

    // 1. Load project
    const projects = await base44.entities.Project.filter({ id: project_id });
    const project = projects[0];
    
    if (!project) {
      return Response.json({ error: 'Project not found' }, { status: 404 });
    }

    // Verify user has access to this project's workspace
    if (user.workspace_id && project.workspace_id !== user.workspace_id) {
      return Response.json({ error: 'Unauthorized: You do not have access to this project' }, { status: 403 });
    }

    // 2. Load MVP map items
    const mapItems = await base44.entities.MVPMapItem.filter({ project_id });
    
    if (mapItems.length === 0) {
      return Response.json({ 
        mode,
        project_id,
        tasks: [],
        message: 'No map items to generate tasks from'
      });
    }

    // 3. Load existing tasks
    const existingTasks = await base44.entities.Task.filter({ project_id });

    // 4. Build AI prompt
    const mapItemsBlock = mapItems.map((m, idx) => 
      `  ${idx + 1}. id=${m.id}\n     title="${m.title}"\n     type="${m.type || 'unknown'}"\n     priority="${m.priority || 'normal'}"\n     description="${(m.description || '').replace(/"/g, '\\"')}"`
    ).join('\n');

    const existingTasksBlock = existingTasks.length === 0 
      ? '  (none yet)' 
      : existingTasks.map((t, idx) => 
          `  ${idx + 1}. title="${t.title}"\n     map_item_id=${t.map_item_id || 'null'}`
        ).join('\n');

    const prompt = `You are a senior product engineer and project planner.

Your job is to convert an MVP map into a set of **implementation tasks** for a dev team (or AI coding agent) to execute.

Each task should be:
- Concrete and actionable (someone can sit down and do it).
- Scoped small enough to complete in a reasonable amount of time.
- Clearly tied to a specific map item when possible.

=== PROJECT CONTEXT ===
Name: ${project.name}
Summary: ${project.description || '(none provided)'}
Target Platform: ${project.target_platform || 'base44'}

=== MVP MAP ITEMS ===
Each item has a stable id that you must reference in tasks as map_item_id.

${mapItemsBlock}

=== EXISTING TASKS (DO NOT DUPLICATE) ===
These tasks already exist. Avoid creating near-duplicates.

${existingTasksBlock}

=== YOUR TASK ===
1. Analyze the MVP map items and project context.
2. Propose a set of implementation tasks that together cover the core MVP.
3. Prioritize tasks that:
   - Deliver a usable end-to-end slice.
   - Set up key data structures and flows.
   - Enable UI and UX for the primary user journeys.
4. For each task, decide:
   - Which map_item_id it belongs to (or null if it is cross-cutting).
   - A short title.
   - A clear description of what to build or change.
   - A category: "spec", "ui", "logic", "data", "integration", "qa", or "other".
   - A priority: "low", "medium", "high".
   - An order_index to define execution order.
5. Do not create more than ${max_tasks} tasks.
6. Do not duplicate existing tasks. If something is partially covered, create complementary tasks, not clones.

=== OUTPUT FORMAT ===
Return **only** a JSON object with this shape:

{
  "tasks": [
    {
      "map_item_id": "uuid-or-null",
      "title": "Short task title",
      "description": "Clear explanation of what to implement.",
      "category": "spec | ui | logic | data | integration | qa | other",
      "priority": "low | medium | high",
      "status": "todo",
      "order_index": 0
    }
  ]
}

- The "tasks" array may be empty if there is not enough information, but try to propose something reasonable if the map has items.
- order_index should start at 0 and increment by 1 in execution order.
- Do not include any comments, markdown, or text outside the JSON.`;

    // 5. Call AI to generate tasks
    const aiResponse = await base44.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: {
        type: 'object',
        properties: {
          tasks: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                map_item_id: { type: ['string', 'null'] },
                title: { type: 'string' },
                description: { type: 'string' },
                category: { type: 'string', enum: ['spec', 'ui', 'logic', 'data', 'integration', 'qa', 'other'] },
                priority: { type: 'string', enum: ['low', 'medium', 'high'] },
                status: { type: 'string' },
                order_index: { type: 'number' }
              },
              required: ['title', 'description', 'category', 'priority', 'status', 'order_index']
            }
          }
        },
        required: ['tasks']
      }
    });

    const generatedTasks = aiResponse.tasks || [];

    // Build map of valid map item IDs for validation
    const validMapItemIds = new Set(mapItems.map(m => m.id));

    // Validate and normalize tasks
    const tasks = generatedTasks.map((t, index) => {
      // Validate map_item_id exists if provided
      const mapItemId = typeof t.map_item_id === 'string' && validMapItemIds.has(t.map_item_id) ? t.map_item_id : null;
      
      return {
        map_item_id: mapItemId,
        title: String(t.title || 'Untitled Task').slice(0, 200),
        description: String(t.description || '').slice(0, 5000),
        category: ['spec', 'ui', 'logic', 'data', 'integration', 'qa', 'other'].includes(t.category) ? t.category : 'other',
        priority: ['low', 'medium', 'high'].includes(t.priority) ? t.priority : 'medium',
        status: 'todo',
        order_index: typeof t.order_index === 'number' ? t.order_index : index
      };
    });

    // If preview mode, return tasks without creating
    if (mode === 'preview') {
      return Response.json({
        mode,
        project_id,
        tasks
      });
    }

    // 6. Create tasks in database
    if (tasks.length === 0) {
      return Response.json({
        mode,
        project_id,
        tasks: [],
        created: 0,
        message: 'No tasks generated'
      });
    }

    const createdTasks = [];
    for (const task of tasks) {
      const created = await base44.asServiceRole.entities.Task.create({
        project_id,
        map_item_id: task.map_item_id,
        title: task.title,
        description: task.description,
        category: task.category,
        status: task.status,
        complexity: task.priority === 'high' ? 'l' : task.priority === 'low' ? 's' : 'm',
        estimated_minutes: task.category === 'spec' || task.category === 'qa' ? 45 : 90
      });
      createdTasks.push(created);
    }

    // Auto-refresh stage after generating tasks
    try {
      await base44.functions.invoke('refreshMvpStage', { project_id });
    } catch (err) {
      console.error('Failed to refresh stage:', err);
    }

    return Response.json({
      mode,
      project_id,
      tasks,
      created: createdTasks.length,
      created_task_ids: createdTasks.map(t => t.id),
      message: `Generated ${createdTasks.length} new tasks from ${mapItems.length} MVP items`
    });

  } catch (error) {
    console.error('Error generating tasks:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});