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

    // 5. Build a compact task summary for the LLM (kept tight to control tokens)
    const taskSummaryForLLM = sortedPhases.map(phase => {
      const categories = tasksByPhase[phase];
      const lines = [`### ${phaseLabels[phase] || phase}`];
      for (const [category, categoryTasks] of Object.entries(categories)) {
        lines.push(`#### ${categoryLabels[category] || category}`);
        for (const task of categoryTasks) {
          const complexity = task.complexity ? ` [${task.complexity.toUpperCase()}]` : '';
          lines.push(`- **${task.title}**${complexity}: ${(task.description || '').slice(0, 400)}`);
        }
      }
      return lines.join('\n');
    }).join('\n\n');

    // 6. Ask the LLM to synthesize a production-grade development prompt
    const llmInstruction = `You are a senior product architect. Given a project and a list of build tasks, write a production-grade Development Prompt that a senior developer or AI coding agent could follow to build the MVP.

PROJECT
- Name: ${project.name}
- Description: ${project.description || '(none provided)'}
- Target Platform: ${project.target_platform || 'base44'}
- App Type: ${project.app_type || 'web'}
- Tags: ${(project.tags || []).join(', ') || '(none)'}

TASKS (${tasks.length} total, grouped by phase and category):
${taskSummaryForLLM}

Produce ONE Markdown document with these top-level sections IN THIS ORDER:

# Development Prompt: <project name>

## Role
Define the senior role/expertise the implementer should embody for THIS specific product. Be specific to the product domain.

## Task
A clear directive describing what to design and implement, including the core capabilities the platform must deliver. Infer these from the project description and the task list. Use a short bulleted list of platform capabilities.

## Context
### Product Overview
A 2–3 sentence positioning summary of what the product does.

### Target Users
A bulleted list of likely target user segments (infer from project name, description, and tasks).

### Platform Stack
- Base44
- React
- Tailwind CSS
- TypeScript-ready architecture
- shadcn/ui components
- Responsive web application

### Core Product Goals
4–6 bulleted high-level goals inferred from the project and tasks.

## Constraints
### Technical Constraints
Bulleted list of technical constraints (Base44 patterns, shadcn/ui, Tailwind, TS compatibility, responsive, loading/empty/error states, etc.).

### UX Constraints
Bulleted list specific to this product's UX needs.

### Business Constraints
Bulleted list (MVP-first, scalability, compliance readiness, etc., adjusted to the product).

## Implementation Tasks
Reorganize the provided tasks into 5–8 strategic, numbered groups (e.g. "1. Core SEO Audit System", "2. Issue Processing", "3. UX & Dashboards", etc.) named for THIS product's domain — NOT generic phase names like "Core Functionality" or "Setup".

For each group:
- Numbered heading (e.g. "### 1. <Strategic Group Name>")
- For each task in that group:
  - Bold task title
  - 2–6 bullets expanding what it must do (you may enrich beyond the original description with reasonable, domain-specific detail)
  - "Complexity: S/M/L" line at the end

Every original task MUST appear exactly once across the groups. Do not drop any. Do not invent new tasks.

## Final Requirements
### Development Standards
Bulleted list (scalable architecture, reusable abstractions, clean separation, accessibility, performance, etc.).

### Deliverables
Bulleted list of what the implementation must produce (frontend UI, backend workflows, auth, dashboards, integrations, docs, QA, etc., adapted to this product).

## Summary
### Product
One-line product description.

### Total Focus Areas
Bulleted list of focus areas covered.

### Objective
One sentence stating the overall objective.

RULES:
- Output ONLY the Markdown document. No preamble, no commentary, no code fences around the whole document.
- Use confident, specific, domain-aware language.
- Keep it scannable — short bullets, not paragraphs.
- All ${tasks.length} tasks must be represented.`;

    const llmResponse = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt: llmInstruction,
      model: 'gpt_5_4'
    });

    const promptBody = (typeof llmResponse === 'string' ? llmResponse : (llmResponse?.text || llmResponse?.content || ''))
      .trim()
      .replace(/^```(?:markdown)?\s*\n/i, '')
      .replace(/\n```\s*$/i, '');

    if (!promptBody || promptBody.length < 200) {
      return Response.json({ error: 'Prompt generation failed — empty or invalid output' }, { status: 500 });
    }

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
      model_used: 'gpt_5_4',
      agent_name: 'Base44 Code Agent',
      notes: `LLM-generated dev prompt for ${tasks.length} tasks across ${sortedPhases.length} phase(s)`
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