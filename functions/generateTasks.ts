import { createClientFromRequest } from 'npm:@base44/sdk@0.8.4';

/**
 * Generate tasks from MVP map items following the exact specification.
 * Converts features and user_flows into spec/ui/logic/data/qa tasks.
 */
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { project_id, include_should = false, include_could = false } = await req.json();
    
    if (!project_id) {
      return Response.json({ error: 'project_id is required' }, { status: 400 });
    }

    // Build allowed priorities
    const allowedPriorities = ['must_have'];
    if (include_should) allowedPriorities.push('should_have');
    if (include_could) allowedPriorities.push('could_have');

    // Get eligible MVP items
    const allItems = await base44.entities.MVPMapItem.filter({ project_id });
    const eligibleItems = allItems.filter(item => 
      (item.type === 'feature' || item.type === 'user_flow') &&
      allowedPriorities.includes(item.priority)
    );

    // Get existing tasks to check for duplicates
    const existingTasks = await base44.entities.Task.filter({ project_id });

    let createdCount = 0;

    for (const item of eligibleItems) {
      if (item.type === 'feature') {
        createdCount += await ensureFeatureTasks(base44, project_id, item, existingTasks);
      } else if (item.type === 'user_flow') {
        createdCount += await ensureFlowTasks(base44, project_id, item, existingTasks);
      }
    }

    // Auto-refresh stage after generating tasks
    if (createdCount > 0) {
      try {
        await base44.functions.invoke('refreshMvpStage', { project_id });
      } catch (err) {
        console.error('Failed to refresh stage:', err);
      }
    }

    return Response.json({
      success: true,
      created: createdCount,
      message: `Created ${createdCount} new tasks from ${eligibleItems.length} MVP items`
    });

  } catch (error) {
    console.error('Error generating tasks:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});

/**
 * Create tasks for a feature item (5 tasks: spec, ui, logic, data, qa)
 */
async function ensureFeatureTasks(base44, projectId, item, existingTasks) {
  let created = 0;

  const taskDefinitions = [
    {
      category: 'spec',
      title: `[Spec] ${item.title}`,
      description: `Define user story and acceptance criteria for "${item.title}".`,
      complexity: 's',
      estimated_minutes: 30
    },
    {
      category: 'ui',
      title: `[UI] ${item.title}`,
      description: `Design and implement the UI for the feature "${item.title}".`,
      complexity: 'm',
      estimated_minutes: 90
    },
    {
      category: 'logic',
      title: `[Logic] ${item.title}`,
      description: `Implement front-end and application logic for "${item.title}".`,
      complexity: 'm',
      estimated_minutes: 120
    },
    {
      category: 'data',
      title: `[Data] ${item.title}`,
      description: `Create or update database tables and row-level security for "${item.title}".`,
      complexity: 'm',
      estimated_minutes: 90
    },
    {
      category: 'qa',
      title: `[QA] ${item.title}`,
      description: `Test the feature "${item.title}" end-to-end and log issues.`,
      complexity: 's',
      estimated_minutes: 45
    }
  ];

  for (const taskDef of taskDefinitions) {
    if (await createTaskIfMissing(base44, projectId, item.id, taskDef, existingTasks)) {
      created++;
    }
  }

  return created;
}

/**
 * Create tasks for a user_flow item (4 tasks: spec, ui, logic, qa)
 */
async function ensureFlowTasks(base44, projectId, item, existingTasks) {
  let created = 0;

  const taskDefinitions = [
    {
      category: 'spec',
      title: `[Spec] Flow – ${item.title}`,
      description: `Define this user flow in detail, including edge cases: "${item.title}".`,
      complexity: 's',
      estimated_minutes: 30
    },
    {
      category: 'ui',
      title: `[UI] Flow – ${item.title}`,
      description: `Design the screens and navigation for the user flow "${item.title}".`,
      complexity: 'm',
      estimated_minutes: 60
    },
    {
      category: 'logic',
      title: `[Logic] Flow – ${item.title}`,
      description: `Implement the transitions and logic for the user flow "${item.title}".`,
      complexity: 'm',
      estimated_minutes: 90
    },
    {
      category: 'qa',
      title: `[QA] Flow – ${item.title}`,
      description: `Test this flow end-to-end: "${item.title}".`,
      complexity: 's',
      estimated_minutes: 45
    }
  ];

  for (const taskDef of taskDefinitions) {
    if (await createTaskIfMissing(base44, projectId, item.id, taskDef, existingTasks)) {
      created++;
    }
  }

  return created;
}

/**
 * Create a task if not already present for (project_id, map_item_id, category)
 */
async function createTaskIfMissing(base44, projectId, mapItemId, taskDef, existingTasks) {
  // Check if task already exists
  const exists = existingTasks.some(task => 
    task.project_id === projectId &&
    task.map_item_id === mapItemId &&
    task.category === taskDef.category
  );

  if (exists) {
    return false;
  }

  // Create the task
  await base44.asServiceRole.entities.Task.create({
    project_id: projectId,
    map_item_id: mapItemId,
    title: taskDef.title,
    description: taskDef.description,
    category: taskDef.category,
    status: 'todo',
    complexity: taskDef.complexity,
    estimated_minutes: taskDef.estimated_minutes
  });

  return true;
}