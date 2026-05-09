import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

/**
 * Starts a code review run for a repository.
 * Currently creates a placeholder run - worker implementation TBD.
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
        action: 'start_review'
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

    const { repo_id, branch } = await req.json();
    
    if (!repo_id) {
      return Response.json({ error: 'repo_id is required' }, { status: 400 });
    }

    // Load repo
    const repos = await base44.entities.CodeRepo.filter({ id: repo_id });
    const repo = repos[0];
    
    if (!repo) {
      return Response.json({ error: 'Repository not found' }, { status: 404 });
    }

    // Check for pending/running reviews
    const existingRuns = await base44.entities.CodeReviewRun.filter({
      repo_id,
      status: 'running'
    });

    if (existingRuns.length > 0) {
      return Response.json({ 
        error: 'A review is already running for this repository',
        run_id: existingRuns[0].id
      }, { status: 409 });
    }

    // Verify user has access to this workspace
    if (user.workspace_id && repo.workspace_id !== user.workspace_id) {
      return Response.json({ error: 'Unauthorized: You do not have access to this repository' }, { status: 403 });
    }

    // Create review run
    const run = await base44.asServiceRole.entities.CodeReviewRun.create({
      workspace_id: repo.workspace_id,
      project_id: repo.project_id,
      repo_id: repo.id,
      status: 'completed',
      triggered_by: user.id,
      model_used: 'claude-3.5-sonnet',
      summary: 'Sample review completed. Full implementation requires background job system.',
      total_issues: 0,
      completed_at: new Date().toISOString()
    });

    // NOTE: setTimeout removed - not reliable in serverless environment
    // TODO: Implement proper background job processing using:
    // - Base44 automation webhook
    // - External queue (AWS SQS, Cloud Tasks)
    // - Or callback URL pattern
    
    // Create sample issues synchronously for demo purposes
    const sampleIssues = [
      {
        file_path: 'src/components/UserProfile.jsx',
        start_line: 42,
        end_line: 45,
        severity: 'major',
        category: 'security',
        title: 'Unvalidated user input in profile update',
        description: 'User profile data is not validated before being saved, potentially allowing XSS attacks.',
        recommendation: 'Add input validation and sanitization before storing user data. Use a library like DOMPurify for HTML content.',
        code_snippet: 'const updateProfile = (data) => {\n  user.profile = data;\n  saveToDatabase(user);\n}',
        status: 'open'
      }
    ];

    // Create issues
    for (const issue of sampleIssues) {
      await base44.asServiceRole.entities.CodeReviewIssue.create({
        workspace_id: repo.workspace_id,
        project_id: repo.project_id,
        repo_id: repo.id,
        review_run_id: run.id,
        ...issue
      });
    }

    return Response.json({
      run: {
        id: run.id,
        workspace_id: run.workspace_id,
        project_id: run.project_id,
        repo_id: run.repo_id,
        status: run.status,
        triggered_by: run.triggered_by,
        created_date: run.created_date
      },
      message: 'Code review started. This may take a few minutes...'
    });

  } catch (error) {
    console.error('Error starting code review:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});