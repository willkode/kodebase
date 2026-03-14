import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Lists code review issues with optional filters.
 */
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { 
      project_id, 
      repo_id, 
      review_run_id,
      severity, 
      category, 
      status,
      limit = 100 
    } = await req.json();
    
    if (!project_id) {
      return Response.json({ error: 'project_id is required' }, { status: 400 });
    }

    // Build filter
    const filter = { project_id };
    
    if (repo_id) filter.repo_id = repo_id;
    if (review_run_id) filter.review_run_id = review_run_id;
    if (severity) filter.severity = severity;
    if (category) filter.category = category;
    if (status) filter.status = status;

    // If no review_run_id specified, get latest run
    if (!review_run_id && repo_id) {
      const runs = await base44.entities.CodeReviewRun.filter(
        { repo_id },
        '-created_date',
        1
      );
      
      if (runs.length > 0) {
        filter.review_run_id = runs[0].id;
      } else {
        return Response.json({ issues: [] });
      }
    }

    const issues = await base44.entities.CodeReviewIssue.filter(
      filter,
      '-created_date',
      limit
    );

    return Response.json({
      issues: issues.map(issue => ({
        id: issue.id,
        file_path: issue.file_path,
        start_line: issue.start_line,
        end_line: issue.end_line,
        severity: issue.severity,
        category: issue.category,
        title: issue.title,
        description: issue.description,
        recommendation: issue.recommendation,
        code_snippet: issue.code_snippet,
        status: issue.status,
        task_id: issue.task_id,
        created_date: issue.created_date
      }))
    });

  } catch (error) {
    console.error('Error listing code review issues:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});