import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Gets the latest code review summary for a project.
 */
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { project_id, repo_id } = await req.json();
    
    if (!project_id) {
      return Response.json({ error: 'project_id is required' }, { status: 400 });
    }

    // Get repos for this project
    const repos = repo_id 
      ? await base44.entities.CodeRepo.filter({ id: repo_id, project_id })
      : await base44.entities.CodeRepo.filter({ project_id });

    // Get latest URL scan run for this project (even if no repos)
    const urlScanRuns = await base44.entities.CodeReviewRun.filter(
      { project_id, repo_id: 'url_scan' },
      '-created_date',
      1
    );
    const urlScanRunForEmpty = urlScanRuns[0] || null;

    let url_scan_issue_counts_empty = { critical: 0, major: 0, minor: 0, total: 0 };
    if (urlScanRunForEmpty) {
      const urlScanIssues = await base44.entities.CodeReviewIssue.filter({
        review_run_id: urlScanRunForEmpty.id
      });
      url_scan_issue_counts_empty = {
        critical: urlScanIssues.filter(i => i.severity === 'critical').length,
        major: urlScanIssues.filter(i => i.severity === 'major').length,
        minor: urlScanIssues.filter(i => i.severity === 'minor').length,
        total: urlScanIssues.length
      };
    }

    if (repos.length === 0) {
      return Response.json({
        project_id,
        repos: [],
        latest_run: null,
        url_scan_run: urlScanRunForEmpty ? {
          id: urlScanRunForEmpty.id,
          status: urlScanRunForEmpty.status,
          summary: urlScanRunForEmpty.summary,
          total_issues: urlScanRunForEmpty.total_issues,
          created_date: urlScanRunForEmpty.created_date,
          completed_at: urlScanRunForEmpty.completed_at
        } : null,
        issue_counts: { critical: 0, major: 0, minor: 0, total: 0 },
        url_scan_issue_counts: url_scan_issue_counts_empty,
        category_counts: {}
      });
    }

    const targetRepoId = repo_id || repos[0].id;

    // Get latest run for this repo
    const runs = await base44.entities.CodeReviewRun.filter(
      { repo_id: targetRepoId },
      '-created_date',
      1
    );

    const latestRun = runs[0] || null;

    if (!latestRun) {
      return Response.json({
        project_id,
        repos: repos.map(r => ({
          id: r.id,
          repo_url: r.repo_url,
          provider: r.provider,
          github_owner: r.github_owner,
          github_repo: r.github_repo
        })),
        latest_run: null,
        url_scan_run: urlScanRunForEmpty ? {
          id: urlScanRunForEmpty.id,
          status: urlScanRunForEmpty.status,
          summary: urlScanRunForEmpty.summary,
          total_issues: urlScanRunForEmpty.total_issues,
          created_date: urlScanRunForEmpty.created_date,
          completed_at: urlScanRunForEmpty.completed_at
        } : null,
        issue_counts: { critical: 0, major: 0, minor: 0, total: 0 },
        url_scan_issue_counts: url_scan_issue_counts_empty,
        category_counts: {}
      });
    }

    // Get issues for latest run
    const issues = await base44.entities.CodeReviewIssue.filter({
      review_run_id: latestRun.id
    });

    // Calculate counts
    const issue_counts = {
      critical: issues.filter(i => i.severity === 'critical').length,
      major: issues.filter(i => i.severity === 'major').length,
      minor: issues.filter(i => i.severity === 'minor').length,
      total: issues.length
    };

    const category_counts = {};
    issues.forEach(issue => {
      category_counts[issue.category] = (category_counts[issue.category] || 0) + 1;
    });

    // Get latest URL scan run for this project
    const urlScanRunsForRepo = await base44.entities.CodeReviewRun.filter(
      { project_id, repo_id: 'url_scan' },
      '-created_date',
      1
    );
    const urlScanRun = urlScanRunsForRepo[0] || null;

    let url_scan_issue_counts = { critical: 0, major: 0, minor: 0, total: 0 };
    if (urlScanRun) {
      const urlScanIssues = await base44.entities.CodeReviewIssue.filter({
        review_run_id: urlScanRun.id
      });
      url_scan_issue_counts = {
        critical: urlScanIssues.filter(i => i.severity === 'critical').length,
        major: urlScanIssues.filter(i => i.severity === 'major').length,
        minor: urlScanIssues.filter(i => i.severity === 'minor').length,
        total: urlScanIssues.length
      };
    }

    return Response.json({
      project_id,
      repos: repos.map(r => ({
        id: r.id,
        repo_url: r.repo_url,
        provider: r.provider,
        github_owner: r.github_owner,
        github_repo: r.github_repo
      })),
      latest_run: {
        id: latestRun.id,
        status: latestRun.status,
        summary: latestRun.summary,
        total_issues: latestRun.total_issues,
        model_used: latestRun.model_used,
        created_date: latestRun.created_date,
        completed_at: latestRun.completed_at
      },
      url_scan_run: urlScanRun ? {
        id: urlScanRun.id,
        status: urlScanRun.status,
        summary: urlScanRun.summary,
        total_issues: urlScanRun.total_issues,
        created_date: urlScanRun.created_date,
        completed_at: urlScanRun.completed_at
      } : null,
      issue_counts,
      url_scan_issue_counts,
      category_counts
    });

  } catch (error) {
    console.error('Error fetching code review summary:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});