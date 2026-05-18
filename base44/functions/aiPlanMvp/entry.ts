import { createClientFromRequest } from 'npm:@base44/sdk@0.8.29';

// AI MVP Planner — takes an intake form and either:
//  - mode=preview: returns generated project + map items + tasks without saving
//  - mode=save: creates all records and returns them
// Gated through checkAndDeductCredits (mvp.plan_with_ai = 8 credits). Preview also charges.

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const {
      mode = 'preview',
      problem = '',
      target_user = '',
      must_dos = [],
      platform = 'base44',
      timeline = '1 month',
      preview, // when mode=save, the previously generated preview payload
    } = body || {};

    // Credit check — only on preview (the AI call). save uses an existing preview, no AI cost.
    if (mode === 'preview') {
      try {
        const creditCheck = await base44.functions.invoke('checkAndDeductCredits', {
          tool: 'mvp',
          action: 'plan_with_ai',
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
    }

    if (mode === 'preview') {
      if (!problem.trim()) {
        return Response.json({ error: 'problem is required' }, { status: 400 });
      }

      const cleanMustDos = (Array.isArray(must_dos) ? must_dos : [])
        .map((s) => String(s || '').trim())
        .filter(Boolean)
        .slice(0, 5);

      const prompt = `You are a senior product engineer helping a builder plan an MVP.

INPUT:
- Problem the app solves: ${problem}
- Target user: ${target_user || '(not specified)'}
- Top things users need to do: ${cleanMustDos.length ? cleanMustDos.map((m, i) => `${i + 1}. ${m}`).join('\n  ') : '(not specified)'}
- Platform: ${platform || 'base44'}
- Launch timeline: ${timeline || '(not specified)'}

YOUR JOB: Generate a complete MVP plan in JSON.

1. project: a Project record
   - name (short, punchy, descriptive)
   - description (1-3 sentences describing the app)
   - app_type: one of [web, mobile, desktop, api, other] (default web)
   - target_platform: one of [base44, react, nextjs, vue, react-native, flutter, other]
   - stage: "mapped"

2. map_items: 3-5 MVPMapItem records — the core features
   - Each: { title, description, type: "feature", priority: "must_have"|"should_have"|"could_have", group: "MVP" }
   - priority should reflect launch criticality

3. tasks: For each map item, 2-3 Task records the builder can sit down and do
   - Each: { map_item_title, title, description, category: one of [spec, ui, logic, data, integration, qa], complexity: "s"|"m"|"l", priority: "low"|"medium"|"high" }
   - The map_item_title field links the task to the matching map_items.title above
   - status defaults to "todo" (don't set it)

Return JSON only.`;

      const result = await base44.integrations.Core.InvokeLLM({
        prompt,
        response_json_schema: {
          type: 'object',
          properties: {
            project: {
              type: 'object',
              properties: {
                name: { type: 'string' },
                description: { type: 'string' },
                app_type: { type: 'string' },
                target_platform: { type: 'string' },
                stage: { type: 'string' },
              },
              required: ['name', 'description'],
            },
            map_items: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  description: { type: 'string' },
                  type: { type: 'string' },
                  priority: { type: 'string' },
                  group: { type: 'string' },
                },
                required: ['title'],
              },
            },
            tasks: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  map_item_title: { type: 'string' },
                  title: { type: 'string' },
                  description: { type: 'string' },
                  category: { type: 'string' },
                  complexity: { type: 'string' },
                  priority: { type: 'string' },
                },
                required: ['title'],
              },
            },
          },
          required: ['project', 'map_items', 'tasks'],
        },
      });

      // Normalize values to entity enums
      const allowedAppTypes = ['web', 'mobile', 'desktop', 'api', 'other'];
      const allowedPlatforms = ['base44', 'react', 'nextjs', 'vue', 'react-native', 'flutter', 'other'];
      const allowedCategories = ['spec', 'ui', 'logic', 'data', 'integration', 'copy', 'qa'];
      const allowedPriorities = ['must_have', 'should_have', 'could_have'];
      const allowedComplexity = ['s', 'm', 'l'];
      const allowedTaskPriority = ['low', 'medium', 'high'];

      const proj = result?.project || {};
      const project = {
        name: String(proj.name || 'Untitled Project').slice(0, 120),
        description: String(proj.description || '').slice(0, 2000),
        app_type: allowedAppTypes.includes(proj.app_type) ? proj.app_type : 'web',
        target_platform: allowedPlatforms.includes(proj.target_platform) ? proj.target_platform : 'base44',
        stage: 'mapped',
        kind: 'mvp',
        status: 'planning',
      };

      const map_items = (result?.map_items || []).slice(0, 6).map((m, i) => ({
        title: String(m.title || `Feature ${i + 1}`).slice(0, 200),
        description: String(m.description || '').slice(0, 2000),
        type: 'feature',
        priority: allowedPriorities.includes(m.priority) ? m.priority : 'should_have',
        group: String(m.group || 'MVP').slice(0, 60),
        order_index: i,
      }));

      const tasks = (result?.tasks || []).slice(0, 20).map((t) => ({
        map_item_title: String(t.map_item_title || '').slice(0, 200),
        title: String(t.title || 'Untitled Task').slice(0, 200),
        description: String(t.description || '').slice(0, 5000),
        category: allowedCategories.includes(t.category) ? t.category : 'ui',
        complexity: allowedComplexity.includes(t.complexity) ? t.complexity : 'm',
        // task priority isn't on the Task entity directly, but kept for UI display
        priority: allowedTaskPriority.includes(t.priority) ? t.priority : 'medium',
      }));

      return Response.json({ mode: 'preview', project, map_items, tasks });
    }

    // ===== SAVE MODE =====
    if (!preview || !preview.project) {
      return Response.json({ error: 'preview payload is required' }, { status: 400 });
    }

    const workspaceId = user.workspace_id;
    if (!workspaceId) {
      return Response.json({ error: 'No workspace found for user' }, { status: 400 });
    }

    const projectRecord = await base44.entities.Project.create({
      workspace_id: workspaceId,
      name: preview.project.name,
      description: preview.project.description,
      app_type: preview.project.app_type || 'web',
      target_platform: preview.project.target_platform || 'base44',
      status: 'planning',
      kind: 'mvp',
      stage: 'mapped',
    });

    // Create map items, keep a title→id map
    const mapItemIdByTitle = new Map();
    const createdMapItems = [];
    for (const m of (preview.map_items || [])) {
      const rec = await base44.entities.MVPMapItem.create({
        project_id: projectRecord.id,
        type: m.type || 'feature',
        title: m.title,
        description: m.description || '',
        priority: m.priority || 'should_have',
        group: m.group || 'MVP',
        order_index: m.order_index || 0,
      });
      mapItemIdByTitle.set(m.title, rec.id);
      createdMapItems.push(rec);
    }

    const createdTasks = [];
    for (const t of (preview.tasks || [])) {
      const linkedId = mapItemIdByTitle.get(t.map_item_title) || null;
      const rec = await base44.entities.Task.create({
        project_id: projectRecord.id,
        map_item_id: linkedId,
        title: t.title,
        description: t.description || '',
        category: t.category || 'ui',
        status: 'todo',
        complexity: t.complexity || 'm',
      });
      createdTasks.push(rec);
    }

    return Response.json({
      mode: 'save',
      project: projectRecord,
      map_items: createdMapItems,
      tasks: createdTasks,
    });
  } catch (error) {
    console.error('aiPlanMvp error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});