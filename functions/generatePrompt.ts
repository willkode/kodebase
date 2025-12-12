import { createClientFromRequest } from 'npm:@base44/sdk@0.8.4';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { task_id, prompt_template_id } = await req.json();
    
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

    // Build replacements map
    const replacements = {
      '{{project_name}}': project?.name || 'Untitled Project',
      '{{project_description}}': project?.description || '',
      '{{project_platform}}': project?.target_platform || 'base44',
      '{{task_title}}': task.title,
      '{{task_description}}': task.description || '',
      '{{task_category}}': task.category,
      '{{task_complexity}}': task.complexity,
      '{{mvp_context}}': mvpContext,
      '{{linked_feature}}': linkedItem ? `${linkedItem.title}: ${linkedItem.description}` : 'None',
      '{{target_tool}}': template.target_tool
    };

    // Replace placeholders in template
    let promptText = template.template_body;
    for (const [key, value] of Object.entries(replacements)) {
      promptText = promptText.replaceAll(key, value);
    }

    // Save prompt instance
    const promptInstance = await base44.asServiceRole.entities.PromptInstance.create({
      task_id,
      prompt_template_id,
      model: user.preferred_ai_model || 'gpt-4',
      prompt_text: promptText
    });

    return Response.json({
      success: true,
      prompt_text: promptText,
      instance_id: promptInstance.id
    });

  } catch (error) {
    console.error('Error generating prompt:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});