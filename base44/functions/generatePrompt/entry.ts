import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { task_id, prompt_template_id, model, extra_variables } = await req.json();
    
    if (!task_id || !prompt_template_id) {
      return Response.json({ error: 'task_id and prompt_template_id are required' }, { status: 400 });
    }

    // Get task
    const tasks = await base44.entities.Task.filter({ id: task_id });
    const task = tasks[0];
    
    if (!task) {
      return Response.json({ error: 'Task not found' }, { status: 404 });
    }

    // Get project
    const projects = await base44.entities.Project.filter({ id: task.project_id });
    const project = projects[0];

    // Get prompt template
    const templates = await base44.entities.PromptTemplate.filter({ id: prompt_template_id });
    const template = templates[0];
    
    if (!template) {
      return Response.json({ error: 'Template not found' }, { status: 404 });
    }

    // Get related MVP items
    const mvpItems = await base44.entities.MVPMapItem.filter({ project_id: task.project_id });
    const linkedItem = task.map_item_id ? mvpItems.find(item => item.id === task.map_item_id) : null;

    // Build MVP context
    const mvpContext = mvpItems
      .filter(item => item.priority === 'must_have')
      .map(item => `- ${item.type}: ${item.title} (${item.description})`)
      .join('\n');

    // Build variables map
    const variables = {
      project_name: project?.name || 'Untitled Project',
      project_summary: project?.description || '',
      product_audience: project?.audience || '',
      overall_goal: project?.overall_goal || '',
      stack_summary: project?.target_platform || 'base44',
      task_title: task.title,
      task_description: task.description || '',
      task_category: task.category || '',
      mvp_context: mvpContext,
      constraints: project?.constraints || '',
      code_snippet: task.code_snippet || ''
    };

    // Merge extra_variables on top
    if (extra_variables) {
      Object.assign(variables, extra_variables);
    }

    // Build replacements map with {{ }} syntax
    const replacements = {};
    for (const [key, value] of Object.entries(variables)) {
      replacements[`{{${key}}}`] = value;
    }

    // Replace placeholders in template
    let promptText = template.template_body;
    for (const [key, value] of Object.entries(replacements)) {
      promptText = promptText.replaceAll(key, value);
    }

    // Get current max version for this task + template
    const existingInstances = await base44.entities.PromptInstance.filter({
      task_id,
      prompt_template_id
    });

    const maxVersion = existingInstances.length > 0
      ? Math.max(...existingInstances.map(i => i.version || 0))
      : 0;
    const newVersion = maxVersion + 1;

    // Mark all existing instances as not latest
    for (const instance of existingInstances) {
      if (instance.is_latest) {
        await base44.asServiceRole.entities.PromptInstance.update(instance.id, {
          is_latest: false
        });
      }
    }

    // Save new prompt instance as latest
    const effectiveModel = model || user.preferred_ai_model || null;
    const promptInstance = await base44.asServiceRole.entities.PromptInstance.create({
      task_id,
      prompt_template_id,
      model: effectiveModel,
      prompt_text: promptText,
      version: newVersion,
      is_latest: true,
      rating: null,
      worked_well: null,
      reason: null,
      notes: null
    });

    return Response.json({
      prompt_instance_id: promptInstance.id,
      prompt_text: promptText,
      template_name: template.name,
      model: effectiveModel,
      version: newVersion,
      variables
    });

  } catch (error) {
    console.error('Error generating prompt:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});