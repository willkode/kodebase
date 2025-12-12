import { createClientFromRequest } from 'npm:@base44/sdk@0.8.4';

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

    // Create review run
    const run = await base44.asServiceRole.entities.CodeReviewRun.create({
      workspace_id: repo.workspace_id,
      project_id: repo.project_id,
      repo_id: repo.id,
      status: 'queued',
      triggered_by: user.id,
      model_used: 'claude-3.5-sonnet'
    });

    // TODO: Trigger worker/background job to:
    // 1. Fetch repo content via GitHub API
    // 2. Chunk and analyze code
    // 3. Call AI with review prompt
    // 4. Insert issues
    // 5. Update run status to 'completed'

    // For now, simulate immediate completion with sample data
    setTimeout(async () => {
      try {
        // Simulate AI review creating sample issues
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
          },
          {
            file_path: 'src/api/fetchData.js',
            start_line: 15,
            end_line: 20,
            severity: 'minor',
            category: 'performance',
            title: 'Missing request debouncing',
            description: 'API requests are not debounced, causing unnecessary server load on rapid user input.',
            recommendation: 'Implement debouncing using lodash.debounce or a custom hook to limit API calls.',
            code_snippet: 'const handleSearch = (query) => {\n  fetchSearchResults(query);\n}',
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

        // Update run
        await base44.asServiceRole.entities.CodeReviewRun.update(run.id, {
          status: 'completed',
          total_issues: sampleIssues.length,
          summary: `Found ${sampleIssues.length} issues: security concerns and performance optimizations needed.`,
          completed_at: new Date().toISOString()
        });
      } catch (err) {
        console.error('Error simulating review completion:', err);
      }
    }, 3000);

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