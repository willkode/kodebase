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
        action: 'prioritize_issues'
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

    const { project_id, issue_ids } = await req.json();

    if (!project_id) {
      return Response.json({ error: 'project_id is required' }, { status: 400 });
    }

    // Limit number of issues to process
    const maxIssues = 100;
    
    // Fetch issues to prioritize
    let issues;
    if (issue_ids && issue_ids.length > 0) {
      if (issue_ids.length > maxIssues) {
        return Response.json({ error: `Maximum ${maxIssues} issues can be prioritized at once` }, { status: 400 });
      }
      issues = await base44.entities.CodeReviewIssue.filter({ project_id, id: { $in: issue_ids } });
    } else {
      issues = await base44.entities.CodeReviewIssue.filter({ project_id, status: { $in: ['open', 'in_progress'] } }, '-created_date', maxIssues);
    }
    
    // Verify user has access to these issues' workspace
    if (issues.length > 0 && user.workspace_id && issues[0].workspace_id !== user.workspace_id) {
      return Response.json({ error: 'Unauthorized: You do not have access to these issues' }, { status: 403 });
    }

    if (issues.length === 0) {
      return Response.json({ message: 'No issues to prioritize', updated: 0 });
    }

    // Sanitize and prepare context for AI analysis (prevent prompt injection)
    const sanitizeForPrompt = (text) => {
      if (!text) return '';
      return String(text).replace(/[<>{}]/g, '').slice(0, 1000);
    };

    const issuesSummary = issues.map(issue => ({
      id: issue.id,
      title: sanitizeForPrompt(issue.title),
      severity: issue.severity,
      category: issue.category,
      file_path: sanitizeForPrompt(issue.file_path),
      description: sanitizeForPrompt(issue.description),
      recommendation: sanitizeForPrompt(issue.recommendation),
      code_snippet: sanitizeForPrompt(issue.code_snippet)
    }));

    // Call AI to analyze and prioritize
    const aiResponse = await base44.integrations.Core.InvokeLLM({
      prompt: `You are an expert code reviewer and project manager. Analyze these code review issues and provide prioritization data.

For each issue, determine:
1. ai_priority_score (1-100, higher = more urgent to fix)
2. business_impact (critical/high/medium/low)
3. fix_complexity (simple/moderate/complex)
4. dependencies (array of issue IDs that should be fixed first, if any)
5. suggested_fix_order (1 = fix first, incrementing)
6. ai_priority_reason (brief explanation)

Consider these factors for prioritization:
- Security issues are highest priority
- Performance issues affecting user experience are high priority
- Issues in critical paths (auth, payments, data handling) rank higher
- Simple fixes with high impact should be done first
- Complex architectural issues may need to wait for simpler fixes
- Issues that other issues depend on should be fixed first

Issues to analyze:
${JSON.stringify(issuesSummary, null, 2)}

Return a JSON array with objects containing: id, ai_priority_score, business_impact, fix_complexity, dependencies, suggested_fix_order, ai_priority_reason`,
      response_json_schema: {
        type: "object",
        properties: {
          prioritized_issues: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                ai_priority_score: { type: "number" },
                business_impact: { type: "string", enum: ["critical", "high", "medium", "low"] },
                fix_complexity: { type: "string", enum: ["simple", "moderate", "complex"] },
                dependencies: { type: "array", items: { type: "string" } },
                suggested_fix_order: { type: "number" },
                ai_priority_reason: { type: "string" }
              },
              required: ["id", "ai_priority_score", "business_impact", "fix_complexity", "suggested_fix_order", "ai_priority_reason"]
            }
          }
        },
        required: ["prioritized_issues"]
      }
    });

    // Update issues with AI prioritization
    const prioritizedIssues = aiResponse.prioritized_issues || [];
    let updated = 0;

    for (const priority of prioritizedIssues) {
      const issue = issues.find(i => i.id === priority.id);
      if (issue) {
        await base44.entities.CodeReviewIssue.update(priority.id, {
          ai_priority_score: priority.ai_priority_score,
          ai_priority_reason: priority.ai_priority_reason,
          business_impact: priority.business_impact,
          fix_complexity: priority.fix_complexity,
          dependencies: priority.dependencies || [],
          suggested_fix_order: priority.suggested_fix_order
        });
        updated++;
      }
    }

    return Response.json({
      success: true,
      updated,
      prioritized_issues: prioritizedIssues
    });

  } catch (error) {
    console.error('Error prioritizing issues:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});