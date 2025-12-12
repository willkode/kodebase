import { createClientFromRequest } from 'npm:@base44/sdk@0.8.4';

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

    // Get all must_have MVP items of type feature or user_flow
    const mvpItems = await base44.entities.MVPMapItem.filter({
      project_id,
      priority: 'must_have'
    });

    const featureItems = mvpItems.filter(item => 
      item.type === 'feature' || item.type === 'user_flow'
    );

    // Get existing tasks to avoid duplicates
    const existingTasks = await base44.entities.Task.filter({ project_id });
    const existingTaskTitles = new Set(existingTasks.map(t => t.title.toLowerCase()));

    const tasksToCreate = [];

    for (const item of featureItems) {
      const baseTitle = item.title;
      
      // Generate task set for each feature
      const taskTemplates = [
        {
          title: `Spec: ${baseTitle}`,
          description: `Write detailed specification for: ${item.description}`,
          category: 'backend',
          complexity: 'm',
          estimated_minutes: 30
        },
        {
          title: `UI: ${baseTitle}`,
          description: `Design and implement user interface for: ${item.description}`,
          category: 'ui',
          complexity: 'm',
          estimated_minutes: 60
        },
        {
          title: `Logic: ${baseTitle}`,
          description: `Implement business logic for: ${item.description}`,
          category: 'backend',
          complexity: 'l',
          estimated_minutes: 90
        },
        {
          title: `Data: ${baseTitle}`,
          description: `Set up data models and persistence for: ${item.description}`,
          category: 'data',
          complexity: 'm',
          estimated_minutes: 45
        },
        {
          title: `QA: ${baseTitle}`,
          description: `Test and validate: ${item.description}`,
          category: 'qa',
          complexity: 's',
          estimated_minutes: 30
        }
      ];

      // Only add tasks that don't already exist
      for (const template of taskTemplates) {
        if (!existingTaskTitles.has(template.title.toLowerCase())) {
          tasksToCreate.push({
            ...template,
            project_id,
            map_item_id: item.id,
            status: 'todo'
          });
        }
      }
    }

    // Bulk create tasks
    if (tasksToCreate.length > 0) {
      await base44.asServiceRole.entities.Task.bulkCreate(tasksToCreate);
    }

    return Response.json({
      success: true,
      created: tasksToCreate.length,
      message: `Created ${tasksToCreate.length} new tasks from ${featureItems.length} MVP items`
    });

  } catch (error) {
    console.error('Error generating tasks:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});