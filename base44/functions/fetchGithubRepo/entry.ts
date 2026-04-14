import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Recursively fetch all files from a GitHub repo using the public API
async function fetchRepoTree(owner, repo, branch = 'main') {
  const treeUrl = `https://api.github.com/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`;
  const res = await fetch(treeUrl, {
    headers: { 'Accept': 'application/vnd.github.v3+json', 'User-Agent': 'KodeBase-RLS-Auditor' }
  });

  if (!res.ok) {
    // Try 'master' branch if 'main' fails
    if (branch === 'main') {
      return fetchRepoTree(owner, repo, 'master');
    }
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `GitHub API error: ${res.status}`);
  }

  const data = await res.json();
  return data.tree || [];
}

async function fetchFileContent(owner, repo, path, branch = 'main') {
  const url = `https://api.github.com/repos/${owner}/${repo}/contents/${path}?ref=${branch}`;
  const res = await fetch(url, {
    headers: { 'Accept': 'application/vnd.github.v3+json', 'User-Agent': 'KodeBase-RLS-Auditor' }
  });
  if (!res.ok) return null;
  const data = await res.json();
  if (data.encoding === 'base64' && data.content) {
    return atob(data.content.replace(/\n/g, ''));
  }
  return null;
}

function parseGithubUrl(url) {
  // Supports: https://github.com/owner/repo, https://github.com/owner/repo.git, etc.
  const match = url.match(/github\.com\/([^\/]+)\/([^\/\s#?.]+)/);
  if (!match) return null;
  return { owner: match[1], repo: match[2].replace(/\.git$/, '') };
}

// File extensions we care about for Base44 apps
const RELEVANT_EXTENSIONS = ['.js', '.jsx', '.ts', '.tsx', '.json', '.css'];
const SKIP_DIRS = ['node_modules', '.git', 'dist', 'build', '.next', '.cache', 'coverage'];
const MAX_FILES = 80;
const MAX_FILE_SIZE = 50000; // 50KB per file

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const { repoUrl } = body;

    if (!repoUrl) {
      return Response.json({ error: 'repoUrl is required.' }, { status: 400 });
    }

    const parsed = parseGithubUrl(repoUrl);
    if (!parsed) {
      return Response.json({ error: 'Invalid GitHub URL. Use format: https://github.com/owner/repo' }, { status: 400 });
    }

    const { owner, repo } = parsed;
    console.log(`[fetchGithubRepo] Fetching tree for ${owner}/${repo}`);

    let tree;
    let branch = 'main';
    try {
      tree = await fetchRepoTree(owner, repo, 'main');
    } catch (e) {
      // fetchRepoTree already tries master as fallback
      return Response.json({ error: `Could not access repo: ${e.message}. Make sure the repo is public.` }, { status: 400 });
    }

    // Filter to relevant source files
    const relevantFiles = tree.filter(item => {
      if (item.type !== 'blob') return false;
      const path = item.path || '';
      if (SKIP_DIRS.some(d => path.startsWith(d + '/') || path.includes('/' + d + '/'))) return false;
      const ext = '.' + path.split('.').pop();
      return RELEVANT_EXTENSIONS.includes(ext);
    });

    // Prioritize: entities, pages, components, functions, then others
    const prioritized = relevantFiles.sort((a, b) => {
      const priority = (p) => {
        if (p.includes('entities/')) return 0;
        if (p.includes('functions/')) return 1;
        if (p.includes('pages/')) return 2;
        if (p.includes('components/')) return 3;
        if (p.includes('Layout')) return 4;
        if (p.includes('App.')) return 5;
        return 6;
      };
      return priority(a.path) - priority(b.path);
    });

    const filesToFetch = prioritized.slice(0, MAX_FILES);
    console.log(`[fetchGithubRepo] Fetching ${filesToFetch.length} of ${relevantFiles.length} relevant files`);

    // Fetch file contents in parallel batches
    const BATCH_SIZE = 10;
    const files = [];
    for (let i = 0; i < filesToFetch.length; i += BATCH_SIZE) {
      const batch = filesToFetch.slice(i, i + BATCH_SIZE);
      const results = await Promise.all(
        batch.map(async (item) => {
          const content = await fetchFileContent(owner, repo, item.path, branch);
          if (!content || content.length > MAX_FILE_SIZE) return null;
          return { path: item.path, content };
        })
      );
      files.push(...results.filter(Boolean));
    }

    console.log(`[fetchGithubRepo] Successfully fetched ${files.length} files`);

    return Response.json({
      owner,
      repo,
      fileCount: files.length,
      totalRelevant: relevantFiles.length,
      files
    });

  } catch (error) {
    console.log(`[fetchGithubRepo] Error: ${error.message}`);
    return Response.json({ error: error.message }, { status: 500 });
  }
});