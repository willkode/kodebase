import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Converts a code review issue into a task.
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
        tool: 'codereview',
        action: 'convert_issue_to_task'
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

    const { issue_id, priority } = await req.json();
    
    if (!issue_id) {
      return Response.json({ error: 'issue_id is required' }, { status: 400 });
    }

    // Load issue
    const issues = await base44.entities.CodeReviewIssue.filter({ id: issue_id });
    const issue = issues[0];
    
    if (!issue) {
      return Response.json({ error: 'Issue not found' }, { status: 404 });
    }

    if (issue.task_id) {
      return Response.json({ 
        error: 'Issue already converted to task',
        task_id: issue.task_id
      }, { status: 409 });
    }

    // Map category to task category
    const categoryMap = {
      'security': 'logic',
      'performance': 'logic',
      'architecture': 'logic',
      'style': 'ui',
      'testing': 'qa',
      'ux': 'ui',
      'other': 'logic'
    };

    // Map severity to complexity
    const complexityMap = {
      'critical': 'l',
      'major': 'm',
      'minor': 's'
    };

    // Map severity to priority if not provided
    const priorityMap = {
      'critical': 'high',
      'major': 'medium',
      'minor': 'low'
    };

    const taskPriority = priority || priorityMap[issue.severity] || 'medium';
    const taskCategory = categoryMap[issue.category] || 'logic';
    const taskComplexity = complexityMap[issue.severity] || 'm';

    // Create task
    const task = await base44.asServiceRole.entities.Task.create({
      project_id: issue.project_id,
      title: `[Code Review] ${issue.title}`,
      description: `**Issue:** ${issue.description}

**Recommendation:** ${issue.recommendation}

**File:** ${issue.file_path} (lines ${issue.start_line || '?'}-${issue.end_line || '?'})

**Severity:** ${issue.severity}
**Category:** ${issue.category}`,
      category: taskCategory,
      status: 'todo',
      complexity: taskComplexity
    });

    // Update issue with task link
    await base44.asServiceRole.entities.CodeReviewIssue.update(issue.id, {
      task_id: task.id,
      status: 'in_progress'
    });

    // Optionally generate dev prompt for this task
    try {
      await base44.functions.invoke('createDevPromptForTask', {
        task_id: task.id
      });
    } catch (err) {
      console.error('Failed to generate dev prompt:', err);
    }

    return Response.json({
      task: {
        id: task.id,
        project_id: task.project_id,
        title: task.title,
        description: task.description,
        category: task.category,
        status: task.status,
        complexity: task.complexity
      },
      message: 'Issue converted to task successfully'
    });

  } catch (error) {
    console.error('Error converting issue to task:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});