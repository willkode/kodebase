import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Bug, Plus, Globe, Play, Settings, GitBranch, Loader2,
  AlertCircle, Code2, BarChart3, Sparkles, Trash2, RefreshCw, Lightbulb,
  ShieldCheck, Zap, FileSearch
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StandaloneIssueList } from "@/components/StandaloneIssueList";
import { CodeReviewSettings } from "@/components/CodeReviewSettings";
import { CodeReviewDashboard } from "@/components/CodeReviewDashboard";
import toast from "react-hot-toast";
import { trackEvent } from '@/components/GoogleAnalytics';

function AISuggestionsPanel({ repos, selectedRepoId, workspaceId, requireAuth }) {
  const [suggestions, setSuggestions] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedRepo, setSelectedRepo] = useState(selectedRepoId);

  const generateSuggestions = async () => {
    if (requireAuth && requireAuth()) return;
    if (!selectedRepo) {
      toast.error('Please select a repository first');
      return;
    }

    setIsGenerating(true);
    try {
      const response = await base44.functions.invoke('generateAppSuggestions', {
        repo_id: selectedRepo,
        workspace_id: workspaceId
      });
      setSuggestions(response.data);
      toast.success('Suggestions generated!');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to generate suggestions');
    } finally {
      setIsGenerating(false);
    }
  };

  const categoryConfig = {
    feature: { label: 'New Feature', color: 'text-red-400', bg: 'bg-red-500/15', border: 'border-red-500/30', icon: Sparkles },
    improvement: { label: 'Improvement', color: 'text-orange-400', bg: 'bg-orange-500/15', border: 'border-orange-500/30', icon: Code2 },
    integration: { label: 'Integration', color: 'text-yellow-400', bg: 'bg-yellow-500/15', border: 'border-yellow-500/30', icon: GitBranch },
    ux: { label: 'UX Enhancement', color: 'text-red-300', bg: 'bg-red-500/10', border: 'border-red-500/20', icon: Globe },
    performance: { label: 'Performance', color: 'text-green-400', bg: 'bg-green-500/15', border: 'border-green-500/30', icon: BarChart3 },
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden">
        <div className="p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <h2 className="font-h2v2 text-xl font-bold text-white">AI Feature Suggestions</h2>
              <p className="text-sm text-gray-400">Get AI-powered recommendations for your app</p>
            </div>
          </div>

          {repos.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <GitBranch className="w-7 h-7 text-red-400" />
              </div>
              <p className="text-gray-200 mb-2 font-medium">No repositories connected</p>
              <p className="text-sm text-gray-500">Add a GitHub repository first to get AI suggestions</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 sm:items-end">
                <div className="flex-1">
                  <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2 block">Select Repository</label>
                  <Select value={selectedRepo || ''} onValueChange={setSelectedRepo}>
                    <SelectTrigger className="bg-[#0d1117] border-gray-700 text-white h-12 rounded-xl">
                      <SelectValue placeholder="Select repository..." />
                    </SelectTrigger>
                    <SelectContent className="bg-[#161b22] border-gray-700">
                      {repos.map(repo => (
                        <SelectItem key={repo.id} value={repo.id} className="text-white">
                          {repo.github_owner && repo.github_repo
                            ? `${repo.github_owner}/${repo.github_repo}`
                            : repo.repo_url}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  onClick={generateSuggestions}
                  disabled={isGenerating || !selectedRepo}
                  className="bg-red-600 hover:bg-red-500 text-white h-12 px-6 rounded-xl font-semibold shadow-lg shadow-red-600/25"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Suggestions
                    </>
                  )}
                </Button>
              </div>

              {isGenerating && (
                <div className="p-6 bg-[#0d1117] rounded-xl border border-red-500/30">
                  <div className="flex items-center gap-3 mb-4">
                    <Loader2 className="w-5 h-5 text-red-400 animate-spin" />
                    <span className="text-white font-medium">Analyzing your codebase...</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full animate-pulse" style={{ width: '60%' }} />
                  </div>
                  <p className="text-xs text-gray-400 mt-3">AI is reviewing your code structure, patterns, and identifying opportunities for new features</p>
                </div>
              )}

              {suggestions && (
                <div className="space-y-4 mt-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-h2v2 text-lg font-bold text-white">Recommended Additions</h3>
                    <span className="text-sm text-gray-400">{suggestions.suggestions?.length || 0} suggestions</span>
                  </div>

                  {suggestions.summary && (
                    <div className="p-4 bg-[#0d1117] rounded-xl border border-gray-800">
                      <p className="text-sm text-gray-300 leading-relaxed">{suggestions.summary}</p>
                    </div>
                  )}

                  <div className="grid gap-4">
                    {suggestions.suggestions?.map((suggestion, idx) => {
                      const config = categoryConfig[suggestion.category] || categoryConfig.feature;
                      const Icon = config.icon;

                      return (
                        <div
                          key={idx}
                          className={`p-5 bg-[#0d1117] rounded-xl border ${config.border} hover:border-opacity-60 transition-colors`}
                        >
                          <div className="flex items-start gap-4">
                            <div className={`p-2 ${config.bg} rounded-lg flex-shrink-0`}>
                              <Icon className={`w-5 h-5 ${config.color}`} />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2 flex-wrap">
                                <h4 className="font-semibold text-white">{suggestion.title}</h4>
                                <span className={`text-xs px-2 py-0.5 rounded-full ${config.bg} ${config.color}`}>
                                  {config.label}
                                </span>
                                {suggestion.priority && (
                                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                                    suggestion.priority === 'high' ? 'bg-red-500/20 text-red-300' :
                                    suggestion.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-300' :
                                    'bg-gray-500/20 text-gray-300'
                                  }`}>
                                    {suggestion.priority} priority
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-gray-300 mb-3 leading-relaxed">{suggestion.description}</p>
                              {suggestion.implementation_hint && (
                                <div className="p-3 bg-gray-900/50 rounded-lg border border-gray-800">
                                  <p className="text-xs text-gray-500 mb-1">Implementation hint:</p>
                                  <p className="text-sm text-gray-200">{suggestion.implementation_hint}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CodeReview() {
  const [showAddUrl, setShowAddUrl] = useState(false);
  const [showAddRepo, setShowAddRepo] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [newUrl, setNewUrl] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [scanningUrlId, setScanningUrlId] = useState(null);
  const [selectedRepoId, setSelectedRepoId] = useState(null);
  const [activeTab, setActiveTab] = useState('review');
  const [workspaceId, setWorkspaceId] = useState(null);
  const queryClient = useQueryClient();

  // Get or create a default workspace for standalone code review
  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const isLoggedIn = !!user;

  // Auth gate: any "use the tool" action triggers login redirect for logged-out users
  const requireAuth = () => {
    if (!isLoggedIn) {
      base44.auth.redirectToLogin();
      return true;
    }
    return false;
  };

  const { data: workspaces = [] } = useQuery({
    queryKey: ['workspaces'],
    queryFn: () => base44.entities.Workspace.filter({ owner_id: user?.id }),
    enabled: !!user?.id
  });

  useEffect(() => {
    if (workspaces.length > 0 && !workspaceId) {
      setWorkspaceId(workspaces[0].id);
    }
  }, [workspaces, workspaceId]);

  // Create workspace if none exists
  const createWorkspaceMutation = useMutation({
    mutationFn: async () => {
      const workspace = await base44.entities.Workspace.create({
        name: 'Code Review',
        owner_id: user.id
      });
      return workspace;
    },
    onSuccess: (data) => {
      setWorkspaceId(data.id);
      queryClient.invalidateQueries(['workspaces']);
    }
  });

  useEffect(() => {
    if (user && workspaces.length === 0 && !createWorkspaceMutation.isPending) {
      createWorkspaceMutation.mutate();
    }
  }, [user, workspaces]);

  // Fetch repos
  const { data: repos = [] } = useQuery({
    queryKey: ['standalone-repos', workspaceId],
    queryFn: () => base44.entities.CodeRepo.filter({ workspace_id: workspaceId }, '-created_date'),
    enabled: !!workspaceId
  });

  // Fetch latest review run for selected repo
  const { data: latestRun } = useQuery({
    queryKey: ['standalone-latest-run', selectedRepoId],
    queryFn: async () => {
      if (!selectedRepoId) return null;
      const runs = await base44.entities.CodeReviewRun.filter({ repo_id: selectedRepoId }, '-created_date', 1);
      return runs[0] || null;
    },
    enabled: !!selectedRepoId,
    refetchInterval: (data) => {
      if (data?.status === 'running' || data?.status === 'queued') return 3000;
      return false;
    }
  });

  // Set first repo as selected
  useEffect(() => {
    if (repos.length > 0 && !selectedRepoId) {
      setSelectedRepoId(repos[0].id);
    }
  }, [repos, selectedRepoId]);

  const addRepoMutation = useMutation({
    mutationFn: async (data) => {
      const response = await base44.functions.invoke('attachCodeRepo', data);
      return response.data;
    },
    onSuccess: (data) => {
      toast.success('Repository added');
      setShowAddRepo(false);
      setRepoUrl('');
      setSelectedRepoId(data.repo?.id);
      queryClient.invalidateQueries(['standalone-repos']);
    },
    onError: () => {
      toast.error('Failed to add repository');
    }
  });

  const startReviewMutation = useMutation({
    mutationFn: async (repoId) => {
      try {
        trackEvent('tool_started', {
          tool_name: 'Code Review',
          tool_id: 'code_review',
          source: 'github_repo',
        });
      } catch (_e) { /* non-blocking */ }
      const response = await base44.functions.invoke('startCodeReview', { repo_id: repoId });
      return response.data;
    },
    onSuccess: () => {
      try {
        trackEvent('tool_completed', {
          tool_name: 'Code Review',
          tool_id: 'code_review',
          source: 'github_repo',
        });
      } catch (_e) { /* non-blocking */ }
      toast.success('Code review started');
      queryClient.invalidateQueries(['standalone-latest-run']);
      queryClient.invalidateQueries(['standalone-issues']);
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Failed to start review');
    }
  });

  // Fetch scanned URLs
  const { data: scannedUrls = [], isLoading: urlsLoading } = useQuery({
    queryKey: ['standalone-scanned-urls', workspaceId],
    queryFn: () => base44.entities.CodeReviewRun.filter({
      workspace_id: workspaceId,
      repo_id: 'url_scan'
    }, '-created_date'),
    enabled: !!workspaceId,
    refetchInterval: scanningUrlId ? 3000 : false
  });

  const addUrlMutation = useMutation({
    mutationFn: async (url) => {
      const response = await base44.entities.CodeReviewRun.create({
        workspace_id: workspaceId,
        project_id: 'standalone',
        repo_id: 'url_scan',
        status: 'queued',
        summary: url
      });
      return response;
    },
    onSuccess: () => {
      toast.success('URL added');
      setShowAddUrl(false);
      setNewUrl('');
      queryClient.invalidateQueries(['standalone-scanned-urls']);
    },
    onError: () => {
      toast.error('Failed to add URL');
    }
  });

  const scanUrlMutation = useMutation({
    mutationFn: async ({ runId, url }) => {
      setScanningUrlId(runId);
      try {
        trackEvent('tool_started', {
          tool_name: 'Code Review',
          tool_id: 'code_review',
          source: 'url_scan',
        });
      } catch (_e) { /* non-blocking */ }
      const response = await base44.functions.invoke('scanUrlForReview', {
        project_id: 'standalone',
        url: url,
        run_id: runId
      });
      return response.data;
    },
    onSuccess: () => {
      try {
        trackEvent('tool_completed', {
          tool_name: 'Code Review',
          tool_id: 'code_review',
          source: 'url_scan',
        });
      } catch (_e) { /* non-blocking */ }
      toast.success('URL scan completed');
      setScanningUrlId(null);
      queryClient.invalidateQueries(['standalone-scanned-urls']);
      queryClient.invalidateQueries(['standalone-issues']);
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Failed to scan URL');
      setScanningUrlId(null);
    }
  });

  const deleteUrlMutation = useMutation({
    mutationFn: async (runId) => {
      await base44.entities.CodeReviewRun.delete(runId);
    },
    onSuccess: () => {
      toast.success('URL removed');
      queryClient.invalidateQueries(['standalone-scanned-urls']);
    },
    onError: () => {
      toast.error('Failed to remove URL');
    }
  });

  const rescanUrlMutation = useMutation({
    mutationFn: async ({ runId, url }) => {
      setScanningUrlId(runId);
      // Reset status to running
      await base44.entities.CodeReviewRun.update(runId, { status: 'running', total_issues: 0 });
      const response = await base44.functions.invoke('scanUrlForReview', {
        project_id: 'standalone',
        url: url,
        run_id: runId
      });
      return response.data;
    },
    onSuccess: () => {
      toast.success('Rescan completed');
      setScanningUrlId(null);
      queryClient.invalidateQueries(['standalone-scanned-urls']);
      queryClient.invalidateQueries(['standalone-issues']);
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Failed to rescan URL');
      setScanningUrlId(null);
    }
  });

  const statusConfig = {
    queued: { label: 'Queued', color: 'text-gray-300', bg: 'bg-gray-700/40' },
    running: { label: 'Running', color: 'text-orange-300', bg: 'bg-orange-500/15' },
    completed: { label: 'Completed', color: 'text-green-300', bg: 'bg-green-500/15' },
    failed: { label: 'Failed', color: 'text-red-300', bg: 'bg-red-500/15' }
  };

  const completedScans = scannedUrls.filter(u => u.status === 'completed');
  const totalIssues = completedScans.reduce((sum, u) => sum + (u.total_issues || 0), 0);

  // Wrappers that gate "use the tool" actions for logged-out users
  const handleAddRepo = () => { if (requireAuth()) return; setShowAddRepo(true); };
  const handleAddUrl = () => { if (requireAuth()) return; setShowAddUrl(true); };
  const handleStartReview = () => { if (requireAuth()) return; startReviewMutation.mutate(selectedRepoId); };
  const handleScanUrl = (runId, url) => { if (requireAuth()) return; scanUrlMutation.mutate({ runId, url }); };
  const handleRescanUrl = (runId, url) => { if (requireAuth()) return; rescanUrlMutation.mutate({ runId, url }); };
  const handleDeleteUrl = (runId) => {
    if (requireAuth()) return;
    if (confirm('Are you sure you want to delete this URL scan?')) {
      deleteUrlMutation.mutate(runId);
    }
  };
  const handleOpenSettings = () => { if (requireAuth()) return; setShowSettings(true); };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      {/* Inter Tight scoped via .font-h2v2, matching Home2/MVPMapper */}
      <Helmet>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </Helmet>
      <style>{`.font-h2v2 { font-family: 'Inter Tight', system-ui, -apple-system, sans-serif; }`}</style>

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-gray-800/50">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-orange-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-[1300px] mx-auto px-6 pt-16 md:pt-20 pb-12 md:pb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-red-500/10 border border-red-500/30">
              <Sparkles className="w-3.5 h-3.5 text-red-400" />
              <span className="text-xs font-semibold text-red-300 tracking-wide uppercase">
                AI Code Review · Free Tool
              </span>
            </div>

            <h1 className="font-h2v2 text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[0.95] mb-5">
              Find bugs before
              <br />
              <span className="bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                they ship.
              </span>
            </h1>

            <p className="font-h2v2 text-base md:text-lg text-gray-400 max-w-2xl leading-relaxed mb-8">
              Scan a GitHub repo or any public URL. Get prioritized issues across security, performance, accessibility, and best practices — analyzed by AI in minutes.
            </p>

            {/* Stats inline */}
            <div className="flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-3 px-4 py-2.5 bg-[#161b22] border border-gray-800 rounded-xl">
                <Globe className="w-4 h-4 text-red-400" />
                <span className="text-xs text-gray-400 uppercase tracking-wider">URLs Scanned</span>
                <span className="text-base font-bold text-white">{completedScans.length}</span>
              </div>
              <div className="inline-flex items-center gap-3 px-4 py-2.5 bg-[#161b22] border border-gray-800 rounded-xl">
                <AlertCircle className="w-4 h-4 text-orange-400" />
                <span className="text-xs text-gray-400 uppercase tracking-wider">Issues Found</span>
                <span className="text-base font-bold text-white">{totalIssues}</span>
              </div>
              <div className="inline-flex items-center gap-3 px-4 py-2.5 bg-[#161b22] border border-gray-800 rounded-xl">
                <ShieldCheck className="w-4 h-4 text-green-400" />
                <span className="text-xs text-gray-400 uppercase tracking-wider">Built by</span>
                <span className="text-base font-bold text-white">Will Kode</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU GET — quick value strip */}
      <section className="border-b border-gray-800/50 bg-[#0d1117]">
        <div className="max-w-[1300px] mx-auto px-6 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { icon: ShieldCheck, title: "Security checks", desc: "Common vulnerabilities, exposed secrets, risky patterns." },
              { icon: Zap, title: "Performance", desc: "Slow queries, render bottlenecks, heavy assets." },
              { icon: FileSearch, title: "Best practices", desc: "Code structure, patterns, maintainability flags." },
              { icon: Lightbulb, title: "AI suggestions", desc: "Recommended features and improvements for your app." },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-xl p-5 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4 text-red-400" />
                  </div>
                  <h3 className="font-h2v2 text-sm font-bold text-white mb-1">{f.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TOOL SURFACE */}
      <div className="max-w-[1300px] mx-auto px-6 py-10 md:py-14">
        {/* Tab Navigation */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div className="flex gap-1 p-1 bg-[#161b22] rounded-xl w-fit border border-gray-800 overflow-x-auto">
            {[
              { id: 'review', label: 'Scan & Review', icon: Bug },
              { id: 'issues', label: 'All Issues', icon: AlertCircle },
              { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
              { id: 'suggestions', label: 'AI Suggestions', icon: Lightbulb },
            ].map(t => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                    active
                      ? 'bg-red-600 text-white shadow-lg shadow-red-600/25'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={handleOpenSettings}
              variant="ghost"
              className="text-gray-300 hover:text-white hover:bg-white/5"
              title="Custom Rules"
            >
              <Settings className="w-4 h-4 mr-2" />
              Custom Rules
            </Button>
          </div>
        </div>

        {activeTab === 'review' && (
          <div className="space-y-6">
            {/* GitHub Repo Section */}
            <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden">
              <div className="p-6 md:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                      <GitBranch className="w-5 h-5 text-red-400" />
                    </div>
                    <div>
                      <h2 className="font-h2v2 text-xl font-bold text-white">GitHub Repository</h2>
                      <p className="text-sm text-gray-400">Connect a repo for full code analysis</p>
                    </div>
                  </div>
                  <Button
                    onClick={handleAddRepo}
                    className="bg-red-600 hover:bg-red-500 text-white rounded-xl font-semibold shadow-lg shadow-red-600/25"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Repository
                  </Button>
                </div>

                {isLoggedIn && repos.length > 0 ? (
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row gap-3 sm:items-end">
                      <div className="flex-1">
                        <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2 block">Repository</label>
                        <Select value={selectedRepoId || ''} onValueChange={setSelectedRepoId}>
                          <SelectTrigger className="bg-[#0d1117] border-gray-700 text-white h-12 rounded-xl">
                            <SelectValue placeholder="Select repository..." />
                          </SelectTrigger>
                          <SelectContent className="bg-[#161b22] border-gray-700">
                            {repos.map(repo => (
                              <SelectItem key={repo.id} value={repo.id} className="text-white">
                                {repo.github_owner && repo.github_repo
                                  ? `${repo.github_owner}/${repo.github_repo}`
                                  : repo.repo_url}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <Button
                        onClick={handleStartReview}
                        disabled={startReviewMutation.isPending || latestRun?.status === 'running' || latestRun?.status === 'queued'}
                        className="bg-red-600 hover:bg-red-500 text-white h-12 px-6 rounded-xl font-semibold shadow-lg shadow-red-600/25"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        {latestRun?.status === 'running' || latestRun?.status === 'queued' ? 'Review in progress...' : 'Run Code Review'}
                      </Button>
                    </div>

                    {latestRun && (
                      <div className="mt-4 p-4 bg-[#0d1117] rounded-xl border border-gray-800">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <div className="flex items-center gap-3 flex-wrap">
                            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Last review:</span>
                            <span className={`text-xs px-3 py-1 rounded-lg font-semibold ${statusConfig[latestRun.status]?.bg} ${statusConfig[latestRun.status]?.color}`}>
                              {statusConfig[latestRun.status]?.label}
                            </span>
                            <span className="text-xs text-gray-500">
                              {new Date(latestRun.created_date).toLocaleString()}
                            </span>
                          </div>
                          {latestRun.total_issues > 0 && (
                            <span className="text-sm text-white font-semibold">{latestRun.total_issues} issues found</span>
                          )}
                        </div>
                        {(latestRun.status === 'running' || latestRun.status === 'queued') && (
                          <div className="mt-3">
                            <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full animate-pulse" style={{ width: '60%' }} />
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-10">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                      <GitBranch className="w-7 h-7 text-red-400" />
                    </div>
                    <p className="text-gray-200 mb-2 font-medium">No repositories connected</p>
                    <p className="text-sm text-gray-500 mb-5">
                      {isLoggedIn ? 'Add a GitHub repo for comprehensive code analysis' : 'Sign in and add a GitHub repo to start a full code analysis'}
                    </p>
                    <Button
                      onClick={handleAddRepo}
                      className="bg-red-600 hover:bg-red-500 text-white rounded-xl font-semibold shadow-lg shadow-red-600/25"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Repository
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* URL Scanner Section */}
            <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden">
              <div className="p-6 md:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-red-400" />
                    </div>
                    <div>
                      <h2 className="font-h2v2 text-xl font-bold text-white">URL Scanner</h2>
                      <p className="text-sm text-gray-400">Analyze any website for code quality issues</p>
                    </div>
                  </div>
                  <Button
                    onClick={handleAddUrl}
                    className="bg-red-600 hover:bg-red-500 text-white rounded-xl font-semibold shadow-lg shadow-red-600/25"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add URL
                  </Button>
                </div>

                {isLoggedIn && urlsLoading ? (
                  <div className="text-center py-12">
                    <div className="w-8 h-8 border-2 border-red-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-gray-400">Loading...</p>
                  </div>
                ) : !isLoggedIn || scannedUrls.length === 0 ? (
                  <div className="text-center py-10">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                      <Globe className="w-7 h-7 text-red-400" />
                    </div>
                    <p className="text-gray-200 mb-2 font-medium">No URLs scanned yet</p>
                    <p className="text-sm text-gray-500 mb-5">
                      {isLoggedIn ? 'Add a URL to start analyzing for code issues' : 'Sign in and drop in a URL to scan for security, performance, and accessibility issues'}
                    </p>
                    <Button
                      onClick={handleAddUrl}
                      className="bg-red-600 hover:bg-red-500 text-white rounded-xl px-6 font-semibold shadow-lg shadow-red-600/25"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Your First URL
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {scannedUrls.map((urlRun) => {
                      const isScanning = scanningUrlId === urlRun.id || urlRun.status === 'running';
                      const isQueued = urlRun.status === 'queued' && scanningUrlId !== urlRun.id;
                      const isCompleted = urlRun.status === 'completed';

                      return (
                        <div key={urlRun.id} className="p-4 bg-[#0d1117] rounded-xl border border-gray-800 hover:border-gray-700 transition-colors">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <Globe className="w-4 h-4 text-red-400 flex-shrink-0" />
                                <span className="text-sm text-white truncate font-medium">{urlRun.summary}</span>
                              </div>
                              <div className="text-xs text-gray-500 mt-1">
                                {new Date(urlRun.created_date).toLocaleString()}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 flex-wrap">
                              {isCompleted && (
                                <span className="text-xs px-2 py-1 rounded-lg bg-green-500/15 text-green-300 font-semibold">
                                  {urlRun.total_issues || 0} issues
                                </span>
                              )}

                              {isQueued && (
                                <Button
                                  size="sm"
                                  onClick={() => handleScanUrl(urlRun.id, urlRun.summary)}
                                  disabled={scanUrlMutation.isPending}
                                  className="bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs h-8 font-semibold"
                                >
                                  <Play className="w-3 h-3 mr-1" />
                                  Scan
                                </Button>
                              )}

                              {isScanning && (
                                <span className="flex items-center gap-2 text-xs text-orange-300 font-semibold">
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                  Scanning...
                                </span>
                              )}

                              {isCompleted && (
                                <>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleRescanUrl(urlRun.id, urlRun.summary)}
                                    disabled={rescanUrlMutation.isPending}
                                    className="text-red-300 hover:text-red-200 hover:bg-red-500/10 h-8 px-2"
                                    title="Rescan URL"
                                  >
                                    <RefreshCw className="w-3.5 h-3.5" />
                                  </Button>
                                  <span className={`text-xs px-2 py-1 rounded-lg font-semibold ${statusConfig.completed.bg} ${statusConfig.completed.color}`}>
                                    Completed
                                  </span>
                                </>
                              )}

                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDeleteUrl(urlRun.id)}
                                disabled={isScanning || deleteUrlMutation.isPending}
                                className="text-gray-400 hover:text-red-300 hover:bg-red-500/10 h-8 px-2"
                                title="Delete URL"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </div>

                          {isScanning && (
                            <div className="mt-3">
                              <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full animate-pulse"
                                  style={{ width: '60%' }}
                                />
                              </div>
                              <div className="flex justify-between mt-1.5 text-xs text-gray-500">
                                <span className="text-orange-300">Fetching</span>
                                <span className="text-orange-300">Analyzing</span>
                                <span>Complete</span>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'issues' && (
          isLoggedIn && workspaceId ? (
            <StandaloneIssueList workspaceId={workspaceId} />
          ) : (
            <LoggedOutTabPlaceholder
              icon={AlertCircle}
              title="All your issues — in one place"
              desc="Once you sign in and run a scan, every flagged issue across all your repos and URLs lands here, sorted by severity."
              onSignIn={() => base44.auth.redirectToLogin()}
            />
          )
        )}

        {activeTab === 'dashboard' && (
          isLoggedIn ? (
            <CodeReviewDashboard projectId="standalone" />
          ) : (
            <LoggedOutTabPlaceholder
              icon={BarChart3}
              title="Your code health dashboard"
              desc="Track trends across scans — issue counts, severity breakdowns, and improvements over time."
              onSignIn={() => base44.auth.redirectToLogin()}
            />
          )
        )}

        {activeTab === 'suggestions' && (
          <AISuggestionsPanel
            repos={isLoggedIn ? repos : []}
            selectedRepoId={selectedRepoId}
            workspaceId={workspaceId}
            requireAuth={requireAuth}
          />
        )}
      </div>

      {/* Add URL Dialog */}
      <Dialog open={showAddUrl} onOpenChange={setShowAddUrl}>
        <DialogContent className="bg-[#0d1117] border-gray-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-3 font-h2v2">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <Globe className="w-5 h-5 text-red-400" />
              </div>
              Add URL to Scan
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2 block">Website URL</label>
              <Input
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://example.com"
                className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500 h-12 rounded-xl"
              />
              <p className="text-xs text-gray-400 mt-2">
                Enter a URL to analyze for security, performance, accessibility, and best practices.
              </p>
            </div>
            <div className="flex gap-3 justify-end pt-4">
              <Button
                variant="outline"
                onClick={() => setShowAddUrl(false)}
                className="border-gray-700 text-gray-200 hover:bg-white/5 bg-transparent rounded-xl"
              >
                Cancel
              </Button>
              <Button
                onClick={() => addUrlMutation.mutate(newUrl)}
                disabled={addUrlMutation.isPending || !newUrl.trim()}
                className="bg-red-600 hover:bg-red-500 text-white rounded-xl font-semibold shadow-lg shadow-red-600/25"
              >
                {addUrlMutation.isPending ? (
                  <span className="flex items-center">
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Adding...
                  </span>
                ) : (
                  <span className="flex items-center">
                    <Plus className="w-4 h-4 mr-2" />
                    Add URL
                  </span>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Repo Dialog */}
      <Dialog open={showAddRepo} onOpenChange={setShowAddRepo}>
        <DialogContent className="bg-[#0d1117] border-gray-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-3 font-h2v2">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <GitBranch className="w-5 h-5 text-red-400" />
              </div>
              Add Code Repository
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2 block">Repository URL</label>
              <Input
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/username/repo"
                className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500 h-12 rounded-xl"
              />
              <p className="text-xs text-gray-400 mt-2">
                Currently supports public GitHub repositories.
              </p>
            </div>
            <div className="flex gap-3 justify-end pt-4">
              <Button
                variant="outline"
                onClick={() => setShowAddRepo(false)}
                className="border-gray-700 text-gray-200 hover:bg-white/5 bg-transparent rounded-xl"
              >
                Cancel
              </Button>
              <Button
                onClick={() => addRepoMutation.mutate({ project_id: 'standalone', repo_url: repoUrl, workspace_id: workspaceId })}
                disabled={addRepoMutation.isPending || !repoUrl.trim()}
                className="bg-red-600 hover:bg-red-500 text-white rounded-xl font-semibold shadow-lg shadow-red-600/25"
              >
                {addRepoMutation.isPending ? (
                  <span className="flex items-center">
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Adding...
                  </span>
                ) : (
                  <span className="flex items-center">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Repository
                  </span>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Custom Rules Settings */}
      {isLoggedIn && workspaceId && (
        <CodeReviewSettings
          workspaceId={workspaceId}
          isOpen={showSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}

function LoggedOutTabPlaceholder({ icon: Icon, title, desc, onSignIn }) {
  return (
    <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-10 text-center">
      <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
        <Icon className="w-7 h-7 text-red-400" />
      </div>
      <h3 className="font-h2v2 text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-400 max-w-md mx-auto mb-6 leading-relaxed">{desc}</p>
      <Button
        onClick={onSignIn}
        className="bg-red-600 hover:bg-red-500 text-white rounded-xl font-semibold shadow-lg shadow-red-600/25"
      >
        Sign in to view
      </Button>
    </div>
  );
}