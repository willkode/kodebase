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
        tool: 'mvp',
        action: 'app_suggestions'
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

    const { repo_id, workspace_id } = await req.json();

    if (!repo_id) {
      return Response.json({ error: 'repo_id is required' }, { status: 400 });
    }

    // Get the repo details
    const repos = await base44.entities.CodeRepo.filter({ id: repo_id });
    const repo = repos[0];

    if (!repo) {
      return Response.json({ error: 'Repository not found' }, { status: 404 });
    }

    // Verify user has access to this workspace
    if (user.workspace_id && repo.workspace_id !== user.workspace_id) {
      return Response.json({ error: 'Unauthorized: You do not have access to this repository' }, { status: 403 });
    }

    // Fetch repository content from GitHub with authentication
    let codeContext = '';
    const githubToken = Deno.env.get('GITHUB_TOKEN'); // Optional: Add to secrets for higher rate limits
    
    if (repo.github_owner && repo.github_repo) {
      try {
        const headers = {
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'Base44-CodeReview'
        };
        
        if (githubToken) {
          headers['Authorization'] = `token ${githubToken}`;
        }
        
        // Fetch the repository's file tree
        const treeResponse = await fetch(
          `https://api.github.com/repos/${repo.github_owner}/${repo.github_repo}/git/trees/main?recursive=1`,
          { headers }
        );
        
        if (treeResponse.ok) {
          const treeData = await treeResponse.json();
          
          // Get relevant files (package.json, README, main source files)
          const relevantFiles = treeData.tree?.filter(item => 
            item.type === 'blob' && (
              item.path === 'package.json' ||
              item.path === 'README.md' ||
              item.path.endsWith('.jsx') ||
              item.path.endsWith('.tsx') ||
              item.path.endsWith('.js') && !item.path.includes('node_modules')
            )
          ).slice(0, 15) || [];

          // Fetch content of key files with rate limit handling
          const filePromises = relevantFiles.slice(0, 10).map(async (file) => {
            try {
              const contentResponse = await fetch(
                `https://api.github.com/repos/${repo.github_owner}/${repo.github_repo}/contents/${file.path}`,
                {
                  headers: githubToken ? {
                    'Accept': 'application/vnd.github.v3+json',
                    'User-Agent': 'Base44-CodeReview',
                    'Authorization': `token ${githubToken}`
                  } : {
                    'Accept': 'application/vnd.github.v3+json',
                    'User-Agent': 'Base44-CodeReview'
                  }
                }
              );
              
              if (contentResponse.ok) {
                const contentData = await contentResponse.json();
                if (contentData.content && contentData.size < 50000) {
                  const decoded = atob(contentData.content);
                  // Sanitize content to prevent prompt injection
                  const sanitized = decoded.replace(/[<>{}]/g, '').substring(0, 3000);
                  return `\n\n--- File: ${file.path} ---\n${sanitized}`;
                }
              }
              
              // Check for rate limiting
              if (contentResponse.status === 403) {
                const rateLimitRemaining = contentResponse.headers.get('X-RateLimit-Remaining');
                if (rateLimitRemaining === '0') {
                  throw new Error('GitHub API rate limit exceeded. Please add GITHUB_TOKEN to secrets.');
                }
              }
            } catch (e) {
              // Skip files that can't be fetched
              return '';
            }
            return '';
          });
          
          const fileContents = await Promise.all(filePromises);
          codeContext += fileContents.filter(c => c).join('');

          // Add file structure
          codeContext += '\n\n--- Project Structure ---\n';
          codeContext += treeData.tree?.slice(0, 50).map(f => f.path).join('\n') || '';
        }
      } catch (e) {
        console.error('Failed to fetch GitHub content:', e);
      }
    }

    // Generate suggestions using AI
    const prompt = `You are an expert software architect and product advisor. Analyze this codebase and suggest new features, improvements, and integrations that would enhance the application.

Repository: ${repo.github_owner}/${repo.github_repo}
${codeContext}

Based on the code structure and existing functionality, provide actionable suggestions for:
1. New features that would add value
2. UX/UI improvements 
3. Performance optimizations
4. Useful integrations (APIs, services)
5. Code quality improvements

For each suggestion, provide:
- A clear title
- Category (feature, improvement, integration, ux, performance)
- Priority (high, medium, low)
- Description of the benefit
- Implementation hint

Be specific and practical. Focus on what would genuinely improve this specific application.`;

    const result = await base44.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: {
        type: "object",
        properties: {
          summary: {
            type: "string",
            description: "Brief overview of the application and general recommendations"
          },
          suggestions: {
            type: "array",
            items: {
              type: "object",
              properties: {
                title: { type: "string" },
                category: { 
                  type: "string",
                  enum: ["feature", "improvement", "integration", "ux", "performance"]
                },
                priority: {
                  type: "string",
                  enum: ["high", "medium", "low"]
                },
                description: { type: "string" },
                implementation_hint: { type: "string" }
              },
              required: ["title", "category", "priority", "description"]
            }
          }
        },
        required: ["summary", "suggestions"]
      }
    });

    return Response.json(result);

  } catch (error) {
    console.error('Error generating suggestions:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});