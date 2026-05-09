import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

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
        action: 'scan_url'
      });
      if (creditCheck?.data?.ok === false) {
        return Response.json(creditCheck.data, { status: 402 });
      }
    } catch (creditErr) {
      // 402 = insufficient credits — block. Anything else = fail open + log.
      const status = creditErr?.response?.status;
      if (status === 402) {
        return Response.json(creditErr.response.data || { error: 'Insufficient credits' }, { status: 402 });
      }
      console.error('Credit check failed (failing open):', status, creditErr.message);
    }

    const { project_id, url, run_id } = await req.json();

    if (!url) {
      return Response.json({ error: 'URL is required' }, { status: 400 });
    }

    // Validate URL format and block SSRF targets
    let parsedUrl;
    try {
      parsedUrl = new URL(url);
      
      // Block internal IPs and localhost
      const hostname = parsedUrl.hostname.toLowerCase();
      const blockedHosts = ['localhost', '127.0.0.1', '0.0.0.0', '169.254.169.254', '::1'];
      const blockedRanges = ['10.', '172.16.', '172.17.', '172.18.', '172.19.', '172.20.', '172.21.', '172.22.', '172.23.', '172.24.', '172.25.', '172.26.', '172.27.', '172.28.', '172.29.', '172.30.', '172.31.', '192.168.'];
      
      if (blockedHosts.includes(hostname) || blockedRanges.some(range => hostname.startsWith(range))) {
        return Response.json({ error: 'Invalid URL: internal or private addresses not allowed' }, { status: 400 });
      }
      
      // Only allow http/https
      if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
        return Response.json({ error: 'Only HTTP/HTTPS URLs are allowed' }, { status: 400 });
      }
    } catch {
      return Response.json({ error: 'Invalid URL format' }, { status: 400 });
    }

    // Get project for workspace_id and verify user access
    const projects = await base44.entities.Project.filter({ id: project_id });
    const project = projects[0];
    
    if (!project) {
      return Response.json({ error: 'Project not found' }, { status: 404 });
    }
    
    // Verify user has access to this workspace
    if (user.workspace_id && project.workspace_id !== user.workspace_id) {
      return Response.json({ error: 'Unauthorized: You do not have access to this project' }, { status: 403 });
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

    // Sanitize HTML content to prevent XSS
    const sanitizeHtml = (text) => {
      if (!text) return text;
      return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;')
        .replace(/\//g, '&#x2F;');
    };

    // Create issues from the analysis
    const createdIssues = [];
    for (const issue of analysisResult.issues || []) {
      const createdIssue = await base44.entities.CodeReviewIssue.create({
        workspace_id: project.workspace_id,
        project_id: project_id,
        repo_id: 'url_scan',
        review_run_id: reviewRun.id,
        file_path: sanitizeHtml(issue.file_path || url),
        severity: ['critical', 'major', 'minor'].includes(issue.severity) ? issue.severity : 'minor',
        category: ['security', 'performance', 'architecture', 'style', 'testing', 'ux', 'other'].includes(issue.category) ? issue.category : 'other',
        title: sanitizeHtml(String(issue.title || 'Untitled Issue').slice(0, 200)),
        description: sanitizeHtml(String(issue.description || '').slice(0, 5000)),
        recommendation: sanitizeHtml(String(issue.recommendation || '').slice(0, 5000)),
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