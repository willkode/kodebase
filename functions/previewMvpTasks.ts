import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Preview what tasks would be generated from MVP map items.
 * Read-only - does not create any tasks.
 */
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { project_id, include_should = true, include_could = false } = await req.json();
    
    if (!project_id) {
      return Response.json({ error: 'project_id is required' }, { status: 400 });
    }

    // Build allowed priorities
    const allowedPriorities = ['must_have'];
    if (include_should) allowedPriorities.push('should_have');
    if (include_could) allowedPriorities.push('could_have');

    // Get all MVP items for summary
    const allItems = await base44.entities.MVPMapItem.filter({ project_id });
    const totalMapItems = allItems.length;

    // Filter eligible items
    const eligibleItems = allItems.filter(item => 
      (item.type === 'feature' || item.type === 'user_flow') &&
      allowedPriorities.includes(item.priority)
    );
    const eligibleMapItems = eligibleItems.length;

    if (eligibleItems.length === 0) {
      return Response.json({
        project_id,
        include_should,
        include_could,
        summary: {
          totalMapItems,
          eligibleMapItems,
          totalExistingTasks: 0,
          totalNewTasks: 0
        },
        items: []
      });
    }

    // Get existing tasks for eligible items
    const allTasks = await base44.entities.Task.filter({ project_id });
    const eligibleItemIds = new Set(eligibleItems.map(i => i.id));
    const existingTasks = allTasks.filter(t => 
      t.map_item_id && eligibleItemIds.has(t.map_item_id)
    );

    // Build lookup: map_item_id -> Set of categories
    const existingByMapItem = new Map();
    for (const task of existingTasks) {
      if (!task.map_item_id) continue;
      const set = existingByMapItem.get(task.map_item_id) || new Set();
      set.add(task.category);
      existingByMapItem.set(task.map_item_id, set);
    }

    const totalExistingTasks = existingTasks.length;
    let totalNewTasks = 0;
    const previewItems = [];

    for (const item of eligibleItems) {
      const presentCategories = existingByMapItem.get(item.id) || new Set();
      
      // Determine categories based on item type
      const categoryList = item.type === 'feature'
        ? ['spec', 'ui', 'logic', 'data', 'qa']
        : ['spec', 'ui', 'logic', 'qa'];

      const categories = {};
      
      for (const cat of categoryList) {
        const exists = presentCategories.has(cat);
        const willCreate = !exists;
        
        categories[cat] = { exists, willCreate };
        
        if (willCreate) {
          totalNewTasks++;
        }
      }

      previewItems.push({
        mvpItemId: item.id,
        title: item.title,
        type: item.type,
        priority: item.priority,
        categories
      });
    }

    return Response.json({
      project_id,
      include_should,
      include_could,
      summary: {
        totalMapItems,
        eligibleMapItems,
        totalExistingTasks,
        totalNewTasks
      },
      items: previewItems
    });

  } catch (error) {
    console.error('Error previewing tasks:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});