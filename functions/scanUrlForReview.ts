import { createClientFromRequest } from 'npm:@base44/sdk@0.8.4';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { project_id, url, run_id } = await req.json();

    if (!url) {
      return Response.json({ error: 'URL is required' }, { status: 400 });
    }

    // Validate URL format
    try {
      new URL(url);
    } catch {
      return Response.json({ error: 'Invalid URL format' }, { status: 400 });
    }

    // Get project for workspace_id
    const projects = await base44.entities.Project.filter({ id: project_id });
    const project = projects[0];
    
    if (!project) {
      return Response.json({ error: 'Project not found' }, { status: 404 });
    }

    let reviewRun;
    
    // If run_id is provided, update existing run; otherwise create new
    if (run_id) {
      await base44.entities.CodeReviewRun.update(run_id, {
        status: 'running',
        triggered_by: user.email,
        model_used: 'claude-3.5-sonnet'
      });
      const runs = await base44.entities.CodeReviewRun.filter({ id: run_id });
      reviewRun = runs[0];
    } else {
      reviewRun = await base44.entities.CodeReviewRun.create({
        workspace_id: project.workspace_id,
        project_id: project_id,
        repo_id: 'url_scan',
        status: 'running',
        triggered_by: user.email,
        model_used: 'claude-3.5-sonnet'
      });
    }

    // Analyze the URL using AI
    const analysisPrompt = `You are a frontend code reviewer and web analyst. Analyze the following website URL and provide a comprehensive code review focusing on:

1. **Security Issues**: XSS vulnerabilities, insecure forms, mixed content, exposed sensitive data
2. **Performance Issues**: Large assets, render-blocking resources, missing optimizations
3. **Accessibility Issues**: Missing alt texts, poor contrast, keyboard navigation problems
4. **SEO Issues**: Missing meta tags, poor structure, broken links
5. **Best Practices**: Outdated patterns, missing security headers, poor error handling

URL to analyze: ${url}

For each issue found, provide:
- A clear title
- The category (security, performance, architecture, style, testing, ux, other)
- Severity (critical, major, minor)
- Description of the problem
- Specific recommendation to fix it
- If applicable, the approximate location or element affected

Focus on actionable, specific issues that a developer can fix.`;

    const analysisResult = await base44.integrations.Core.InvokeLLM({
      prompt: analysisPrompt,
      add_context_from_internet: true,
      response_json_schema: {
        type: "object",
        properties: {
          summary: { type: "string" },
          issues: {
            type: "array",
            items: {
              type: "object",
              properties: {
                title: { type: "string" },
                category: { type: "string" },
                severity: { type: "string" },
                description: { type: "string" },
                recommendation: { type: "string" },
                file_path: { type: "string" }
              }
            }
          }
        }
      }
    });

    // Create issues from the analysis
    const createdIssues = [];
    for (const issue of analysisResult.issues || []) {
      const createdIssue = await base44.entities.CodeReviewIssue.create({
        workspace_id: project.workspace_id,
        project_id: project_id,
        repo_id: 'url_scan',
        review_run_id: reviewRun.id,
        file_path: issue.file_path || url,
        severity: ['critical', 'major', 'minor'].includes(issue.severity) ? issue.severity : 'minor',
        category: ['security', 'performance', 'architecture', 'style', 'testing', 'ux', 'other'].includes(issue.category) ? issue.category : 'other',
        title: issue.title,
        description: issue.description,
        recommendation: issue.recommendation,
        status: 'open'
      });
      createdIssues.push(createdIssue);
    }

    // Update the review run
    await base44.entities.CodeReviewRun.update(reviewRun.id, {
      status: 'completed',
      summary: analysisResult.summary || `Found ${createdIssues.length} issues from URL scan`,
      total_issues: createdIssues.length,
      completed_at: new Date().toISOString()
    });

    return Response.json({
      success: true,
      run_id: reviewRun.id,
      issues_found: createdIssues.length,
      summary: analysisResult.summary
    });

  } catch (error) {
    console.error('Error scanning URL:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});