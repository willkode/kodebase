import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Creates a developer-level prompt for multiple tasks.
 * Groups tasks by phase and category for a comprehensive build prompt.
 */

const phaseOrder = {
  setup: 1,
  core: 2,
  features: 3,
  integrations: 4,
  polish: 5,
  launch: 6
};

const phaseLabels = {
  setup: 'Setup & Configuration',
  core: 'Core Functionality',
  features: 'Features',
  integrations: 'Integrations',
  polish: 'Polish & UX',
  launch: 'Launch Preparation'
};

const categoryLabels = {
  spec: 'Specification',
  ui: 'UI/Frontend',
  logic: 'Business Logic',
  data: 'Data & Database',
  integration: 'External Integration',
  copy: 'Content/Copy',
  qa: 'Quality Assurance'
};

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
        action: 'create_dev_prompts_bulk'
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

    const { task_ids } = await req.json();
    
    if (!task_ids || !Array.isArray(task_ids) || task_ids.length === 0) {
      return Response.json({ error: 'task_ids array is required' }, { status: 400 });
    }

    // 1. Load all tasks
    const allTasks = await Promise.all(
      task_ids.map(id => base44.entities.Task.filter({ id }))
    );
    const tasks = allTasks.flat().filter(Boolean);
    
    if (tasks.length === 0) {
      return Response.json({ error: 'No tasks found' }, { status: 404 });
    }

    // 2. Load project (assume all tasks are from same project)
    const projectId = tasks[0].project_id;
    const projects = await base44.entities.Project.filter({ id: projectId });
    const project = projects[0];
    
    if (!project) {
      return Response.json({ error: 'Project not found' }, { status: 404 });
    }

    // 3. Group tasks by phase, then by category
    const tasksByPhase = {};
    for (const task of tasks) {
      const phase = task.phase || 'core';
      if (!tasksByPhase[phase]) {
        tasksByPhase[phase] = {};
      }
      const category = task.category || 'logic';
      if (!tasksByPhase[phase][category]) {
        tasksByPhase[phase][category] = [];
      }
      tasksByPhase[phase][category].push(task);
    }

    // 4. Sort phases by order
    const sortedPhases = Object.keys(tasksByPhase).sort(
      (a, b) => (phaseOrder[a] || 99) - (phaseOrder[b] || 99)
    );

    // 5. Build the prompt
    let promptBody = `# Development Prompt: ${project.name}

## Project Overview
${project.description || 'No description provided.'}

**Platform:** Base44 (React, Tailwind CSS, TypeScript-ready)
**Target:** ${project.target_platform || 'Web Application'}

---

## Tasks to Implement

`;

    for (const phase of sortedPhases) {
      const categories = tasksByPhase[phase];
      promptBody += `### ${phaseLabels[phase] || phase}\n\n`;

      for (const [category, categoryTasks] of Object.entries(categories)) {
        promptBody += `#### ${categoryLabels[category] || category}\n\n`;
        
        for (const task of categoryTasks) {
          promptBody += `**${task.title}**\n`;
          if (task.description) {
            promptBody += `${task.description}\n`;
          }
          if (task.complexity) {
            promptBody += `- Complexity: ${task.complexity.toUpperCase()}\n`;
          }
          if (task.notes) {
            promptBody += `- Notes: ${task.notes}\n`;
          }
          promptBody += '\n';
        }
      }
    }

    promptBody += `---

## Implementation Guidelines

1. Follow Base44 platform patterns and best practices
2. Use existing shadcn/ui components from @/components/ui
3. Use Tailwind CSS for styling
4. Create focused, reusable components
5. Handle loading and error states appropriately
6. Ensure responsive design for mobile and desktop

## Summary

- **Total Tasks:** ${tasks.length}
- **Phases:** ${sortedPhases.map(p => phaseLabels[p] || p).join(', ')}

Please implement these tasks in the order presented, ensuring each builds upon the previous work.`;

    const title = tasks.length === 1 
      ? `Dev prompt for: ${tasks[0].title}`
      : `Dev prompt for ${tasks.length} tasks (${sortedPhases.map(p => phaseLabels[p]).join(', ')})`;

    // 6. Create prompt instance
    const promptInstance = await base44.asServiceRole.entities.PromptInstance.create({
      workspace_id: project.workspace_id,
      project_id: project.id,
      task_id: tasks[0].id, // Primary task reference
      prompt_template_id: 'multi-task',
      title,
      prompt_body: promptBody,
      variables_used: {
        task_count: tasks.length,
        task_ids: task_ids,
        phases: sortedPhases
      },
      model_used: 'Base44 AI',
      agent_name: 'Base44 Code Agent',
      notes: `Generated for ${tasks.length} tasks across ${sortedPhases.length} phase(s)`
    });

    return Response.json({
      prompt: {
        id: promptInstance.id,
        workspace_id: promptInstance.workspace_id,
        project_id: promptInstance.project_id,
        task_id: promptInstance.task_id,
        title: promptInstance.title,
        prompt_body: promptInstance.prompt_body,
        variables_used: promptInstance.variables_used,
        created_date: promptInstance.created_date
      }
    });

  } catch (error) {
    console.error('Error creating dev prompt for tasks:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});