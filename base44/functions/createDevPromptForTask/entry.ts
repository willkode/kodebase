import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Creates a developer-level prompt for a task.
 * Renders template with task and project context.
 */

function renderPromptTemplate(templateBody, vars) {
  let result = templateBody;
  
  for (const [key, value] of Object.entries(vars)) {
    const pattern = new RegExp(`{{\\s*${key}\\s*}}`, 'g');
    result = result.replace(pattern, value || '');
  }
  
  return result;
}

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
        action: 'create_dev_prompt'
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

    const { task_id, template_id } = await req.json();
    
    if (!task_id) {
      return Response.json({ error: 'task_id is required' }, { status: 400 });
    }

    // 1. Load task
    const tasks = await base44.entities.Task.filter({ id: task_id });
    const task = tasks[0];
    
    if (!task) {
      return Response.json({ error: 'Task not found' }, { status: 404 });
    }

    // 2. Load project
    const projects = await base44.entities.Project.filter({ id: task.project_id });
    const project = projects[0];
    
    if (!project) {
      return Response.json({ error: 'Project not found' }, { status: 404 });
    }

    // 3. Load map item if exists
    let mapItem = null;
    if (task.map_item_id) {
      const mapItems = await base44.entities.MVPMapItem.filter({ id: task.map_item_id });
      mapItem = mapItems[0];
    }

    // 4. Load template (use provided or find default Base44 dev template)
    let template;
    if (template_id) {
      const templates = await base44.entities.PromptTemplate.filter({ id: template_id });
      template = templates[0];
    } else {
      // Find Base44 dev-level template
      const templates = await base44.entities.PromptTemplate.filter({ 
        workspace_id: user.workspace_id,
        use_case: 'build_page' // or we could add 'build_task' as a use case
      });
      template = templates[0];
      
      // If no template found, create a basic one
      if (!template) {
        template = {
          template_body: `You are an expert Base44 developer.

Project: {{project_name}}
{{project_description}}

Task: {{task_title}}
Category: {{task_category}}

Description:
{{task_description}}

{{mvp_context}}

Please implement this task following Base44 best practices. Create clean, maintainable code.`
        };
      }
    }

    if (!template) {
      return Response.json({ error: 'No prompt template found' }, { status: 404 });
    }

    // 5. Build variable map
    const vars = {
      project_name: project.name || '',
      project_description: project.description || '',
      project_summary: project.description || '',
      product_audience: project.tags?.join(', ') || '',
      overall_goal: `Build MVP: ${project.name}`,
      stack_summary: `Base44 platform (React, Tailwind, ${project.target_platform || 'base44'})`,
      task_title: task.title || '',
      task_description: task.description || '',
      task_category: task.category || '',
      mvp_context: mapItem 
        ? `Related MVP item: ${mapItem.title}\n${mapItem.description || ''}`
        : 'Standalone task',
      constraints: 'Follow Base44 platform patterns and best practices.'
    };

    // 6. Render template
    const promptBody = renderPromptTemplate(template.template_body, vars);
    const title = `Dev prompt for: ${task.title}`;

    // 7. Create prompt instance
    const promptInstance = await base44.asServiceRole.entities.PromptInstance.create({
      workspace_id: project.workspace_id,
      project_id: project.id,
      task_id: task.id,
      prompt_template_id: template.id || 'default',
      title,
      prompt_body: promptBody,
      variables_used: vars,
      model_used: 'Base44 AI',
      agent_name: 'Base44 Code Agent',
      notes: null
    });

    return Response.json({
      prompt: {
        id: promptInstance.id,
        workspace_id: promptInstance.workspace_id,
        project_id: promptInstance.project_id,
        task_id: promptInstance.task_id,
        template_id: promptInstance.prompt_template_id,
        title: promptInstance.title,
        prompt_body: promptInstance.prompt_body,
        variables_used: promptInstance.variables_used,
        created_date: promptInstance.created_date
      }
    });

  } catch (error) {
    console.error('Error creating dev prompt:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});