import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Attaches a code repository to a project for code reviews.
 */
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { project_id, repo_url, default_branch = 'main', workspace_id } = await req.json();
    
    if (!project_id || !repo_url) {
      return Response.json({ error: 'project_id and repo_url are required' }, { status: 400 });
    }

    // Get or use workspace_id
    const targetWorkspaceId = workspace_id || user.workspace_id;
    
    if (!targetWorkspaceId) {
      return Response.json({ error: 'workspace_id is required and not found in user profile' }, { status: 400 });
    }
    
    // Verify user has access to this workspace
    if (user.workspace_id && targetWorkspaceId !== user.workspace_id) {
      return Response.json({ error: 'Unauthorized: You do not have access to this workspace' }, { status: 403 });
    }

    // Parse GitHub URL
    let provider = 'github';
    let github_owner = null;
    let github_repo = null;

    try {
      const url = new URL(repo_url);
      if (url.hostname === 'github.com') {
        const parts = url.pathname.split('/').filter(p => p);
        if (parts.length >= 2) {
          github_owner = parts[0];
          github_repo = parts[1].replace('.git', '');
        }
      }
    } catch (err) {
      console.error('Failed to parse repo URL:', err);
    }

    // Create repo record
    const repo = await base44.asServiceRole.entities.CodeRepo.create({
      workspace_id: targetWorkspaceId,
      project_id,
      provider,
      repo_url,
      default_branch,
      github_owner,
      github_repo
    });

    return Response.json({
      repo: {
        id: repo.id,
        workspace_id: repo.workspace_id,
        project_id: repo.project_id,
        provider: repo.provider,
        repo_url: repo.repo_url,
        default_branch: repo.default_branch,
        github_owner: repo.github_owner,
        github_repo: repo.github_repo,
        created_date: repo.created_date
      }
    });

  } catch (error) {
    console.error('Error attaching repo:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});