import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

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

    // Get all issues for this project
    const issues = await base44.entities.CodeReviewIssue.filter({ project_id });

    const now = new Date();
    const oneWeekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    // Calculate stats
    const by_status = {
      open: 0,
      in_progress: 0,
      resolved: 0,
      wont_fix: 0
    };

    const by_severity = {
      critical: 0,
      major: 0,
      minor: 0
    };

    const assigneeMap = {};
    let overdue = 0;
    let due_soon = 0;
    let recent_resolved = 0;

    issues.forEach(issue => {
      // Status
      const status = issue.status || 'open';
      if (by_status[status] !== undefined) {
        by_status[status]++;
      }

      // Severity
      if (by_severity[issue.severity] !== undefined) {
        by_severity[issue.severity]++;
      }

      // Assignee
      if (issue.assigned_to) {
        if (!assigneeMap[issue.assigned_to]) {
          assigneeMap[issue.assigned_to] = { email: issue.assigned_to, count: 0, open: 0 };
        }
        assigneeMap[issue.assigned_to].count++;
        if (status === 'open' || status === 'in_progress') {
          assigneeMap[issue.assigned_to].open++;
        }
      }

      // Due dates
      if (issue.due_date && (status === 'open' || status === 'in_progress')) {
        const dueDate = new Date(issue.due_date);
        if (dueDate < now) {
          overdue++;
        } else if (dueDate <= oneWeekFromNow) {
          due_soon++;
        }
      }

      // Recent resolved
      if (issue.resolved_at) {
        const resolvedDate = new Date(issue.resolved_at);
        if (resolvedDate >= oneWeekAgo) {
          recent_resolved++;
        }
      }
    });

    const by_assignee = Object.values(assigneeMap).sort((a, b) => b.count - a.count);

    return Response.json({
      total_issues: issues.length,
      by_status,
      by_severity,
      by_assignee,
      overdue,
      due_soon,
      recent_resolved
    });

  } catch (error) {
    console.error('Error fetching dashboard:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});