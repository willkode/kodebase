import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  Bug, Plus, Globe, Play, Settings, GitBranch, Loader2, 
  AlertCircle, Code2, BarChart3, Sparkles, ArrowLeft, Trash2, RefreshCw, Lightbulb
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StandaloneIssueList } from "@/components/StandaloneIssueList";
import { CodeReviewSettings } from "@/components/CodeReviewSettings";
import { CodeReviewDashboard } from "@/components/CodeReviewDashboard";
import { ProAccessGate } from "@/components/ProAccessGate";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import toast from "react-hot-toast";
import { trackEvent } from '@/components/GoogleAnalytics';

function AISuggestionsPanel({ repos, selectedRepoId, workspaceId }) {
  const [suggestions, setSuggestions] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedRepo, setSelectedRepo] = useState(selectedRepoId);
  const queryClient = useQueryClient();

  const generateSuggestions = async () => {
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
    feature: { label: 'New Feature', color: 'text-purple-400', bg: 'bg-purple-500/20', border: 'border-purple-500/30', icon: Sparkles },
    improvement: { label: 'Improvement', color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30', icon: Code2 },
    integration: { label: 'Integration', color: 'text-cyan-400', bg: 'bg-cyan-500/20', border: 'border-cyan-500/30', icon: GitBranch },
    ux: { label: 'UX Enhancement', color: 'text-pink-400', bg: 'bg-pink-500/20', border: 'border-pink-500/30', icon: Globe },
    performance: { label: 'Performance', color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30', icon: BarChart3 },
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-amber-500 to-orange-500" />
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl">
                <Lightbulb className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">AI Feature Suggestions</h2>
                <p className="text-sm text-gray-400">Get AI-powered recommendations for your app</p>
              </div>
            </div>
          </div>

          {repos.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center">
                <GitBranch className="w-8 h-8 text-amber-400" />
              </div>
              <p className="text-gray-300 mb-2">No repositories connected</p>
              <p className="text-sm text-gray-500">Add a GitHub repository first to get AI suggestions</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <label className="text-sm text-gray-400 mb-2 block">Select Repository</label>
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
                  className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 h-12 px-6 rounded-xl"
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
                <div className="p-6 bg-[#0d1117] rounded-xl border border-amber-500/30">
                  <div className="flex items-center gap-3 mb-4">
                    <Loader2 className="w-5 h-5 text-amber-400 animate-spin" />
                    <span className="text-white font-medium">Analyzing your codebase...</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full animate-pulse" style={{ width: '60%' }} />
                  </div>
                  <p className="text-xs text-gray-400 mt-3">AI is reviewing your code structure, patterns, and identifying opportunities for new features</p>
                </div>
              )}

              {suggestions && (
                <div className="space-y-4 mt-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Recommended Additions</h3>
                    <span className="text-sm text-gray-400">{suggestions.suggestions?.length || 0} suggestions</span>
                  </div>

                  {suggestions.summary && (
                    <div className="p-4 bg-[#0d1117] rounded-xl border border-gray-800">
                      <p className="text-sm text-gray-300">{suggestions.summary}</p>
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
                              <div className="flex items-center gap-2 mb-2">
                                <h4 className="font-semibold text-white">{suggestion.title}</h4>
                                <span className={`text-xs px-2 py-0.5 rounded-full ${config.bg} ${config.color}`}>
                                  {config.label}
                                </span>
                                {suggestion.priority && (
                                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                                    suggestion.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                                    suggestion.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                    'bg-gray-500/20 text-gray-400'
                                  }`}>
                                    {suggestion.priority} priority
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-gray-400 mb-3">{suggestion.description}</p>
                              {suggestion.implementation_hint && (
                                <div className="p-3 bg-gray-900/50 rounded-lg border border-gray-800">
                                  <p className="text-xs text-gray-500 mb-1">Implementation hint:</p>
                                  <p className="text-sm text-gray-300">{suggestion.implementation_hint}</p>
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
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me()
  });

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
    queued: { label: 'Queued', color: 'text-gray-400', bg: 'bg-gray-600/20' },
    running: { label: 'Running', color: 'text-blue-400', bg: 'bg-blue-600/20' },
    completed: { label: 'Completed', color: 'text-green-400', bg: 'bg-green-600/20' },
    failed: { label: 'Failed', color: 'text-red-400', bg: 'bg-red-600/20' }
  };

  const completedScans = scannedUrls.filter(u => u.status === 'completed');
  const totalIssues = completedScans.reduce((sum, u) => sum + (u.total_issues || 0), 0);

  // Show access gate if not logged in
  if (!userLoading && !user) {
    return <ProAccessGate isLoggedIn={false} toolName="Code Review" icon={Bug} />;
  }

  if (!user || !workspaceId) {
    return (
      <div className="min-h-screen bg-[#0a0e17] text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      {/* Hero Header */}
      <div className="relative overflow-hidden border-b border-gray-800/50">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Left: Title */}
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
                <Bug className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">AI Code Review</h1>
                <p className="text-gray-400">Scan websites and code for issues</p>
              </div>
            </div>

            {/* Right: Stats & Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3 px-4 py-2.5 bg-[#161b22] border border-gray-800 rounded-xl">
                <Globe className="w-4 h-4 text-cyan-400" />
                <span className="text-sm text-gray-400">URLs Scanned</span>
                <span className="text-lg font-bold text-white">{completedScans.length}</span>
              </div>
              <div className="flex items-center gap-3 px-4 py-2.5 bg-[#161b22] border border-gray-800 rounded-xl">
                <AlertCircle className="w-4 h-4 text-red-400" />
                <span className="text-sm text-gray-400">Issues Found</span>
                <span className="text-lg font-bold text-white">{totalIssues}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Tab Navigation */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex gap-1 p-1 bg-[#161b22] rounded-xl w-fit border border-gray-800">
            <button
              onClick={() => setActiveTab('review')}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'review'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Bug className="w-4 h-4" />
              Scan & Review
            </button>
            <button
              onClick={() => setActiveTab('issues')}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'issues'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <AlertCircle className="w-4 h-4" />
              All Issues
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'dashboard'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('suggestions')}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'suggestions'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              AI Suggestions
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={() => setShowSettings(true)}
              variant="ghost"
              className="text-gray-400 hover:text-white hover:bg-white/5"
              title="Custom Rules"
            >
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {activeTab === 'review' && (
          <div className="space-y-6">
            {/* GitHub Repo Section */}
            <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-purple-500 to-pink-500" />
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
                      <GitBranch className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-white">GitHub Repository</h2>
                      <p className="text-sm text-gray-400">Connect a repo for full code analysis</p>
                    </div>
                  </div>
                  <Button
                    onClick={() => setShowAddRepo(true)}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-xl"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Repository
                  </Button>
                </div>

                {repos.length > 0 ? (
                  <div className="space-y-4">
                    <div className="flex gap-4 items-end">
                      <div className="flex-1">
                        <label className="text-sm text-gray-400 mb-2 block">Repository</label>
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
                        onClick={() => startReviewMutation.mutate(selectedRepoId)}
                        disabled={startReviewMutation.isPending || latestRun?.status === 'running' || latestRun?.status === 'queued'}
                        className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 h-12 px-6 rounded-xl"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        {latestRun?.status === 'running' || latestRun?.status === 'queued' ? 'Review in progress...' : 'Run Code Review'}
                      </Button>
                    </div>

                    {latestRun && (
                      <div className="mt-4 p-4 bg-[#0d1117] rounded-xl border border-gray-800">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-sm text-gray-400">Last Review:</span>
                            <span className={`text-xs px-3 py-1.5 rounded-lg font-medium ${statusConfig[latestRun.status]?.bg} ${statusConfig[latestRun.status]?.color}`}>
                              {statusConfig[latestRun.status]?.label}
                            </span>
                            <span className="text-sm text-gray-500">
                              {new Date(latestRun.created_date).toLocaleString()}
                            </span>
                          </div>
                          {latestRun.total_issues > 0 && (
                            <span className="text-sm text-white font-medium">{latestRun.total_issues} issues found</span>
                          )}
                        </div>
                        {(latestRun.status === 'running' || latestRun.status === 'queued') && (
                          <div className="mt-3">
                            <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse" style={{ width: '60%' }} />
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                      <GitBranch className="w-7 h-7 text-purple-400" />
                    </div>
                    <p className="text-gray-300 mb-2">No repositories connected</p>
                    <p className="text-sm text-gray-500 mb-4">Add a GitHub repo for comprehensive code analysis</p>
                    <Button 
                      onClick={() => setShowAddRepo(true)} 
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-xl"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Repository
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Add URL Section */}
            <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-cyan-500 to-blue-500" />
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl">
                      <Globe className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-white">URL Scanner</h2>
                      <p className="text-sm text-gray-400">Analyze websites for code quality issues</p>
                    </div>
                  </div>
                  <Button
                    onClick={() => setShowAddUrl(true)}
                    className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 rounded-xl"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add URL
                  </Button>
                </div>

                {urlsLoading ? (
                  <div className="text-center py-12">
                    <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-gray-400">Loading...</p>
                  </div>
                ) : scannedUrls.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center">
                      <Globe className="w-8 h-8 text-cyan-400" />
                    </div>
                    <p className="text-gray-300 mb-2">No URLs scanned yet</p>
                    <p className="text-sm text-gray-500 mb-6">Add a URL to start analyzing for code issues</p>
                    <Button 
                      onClick={() => setShowAddUrl(true)} 
                      className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 rounded-xl px-6"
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
                        <div key={urlRun.id} className="p-4 bg-[#0d1117] rounded-xl border border-gray-800">
                          <div className="flex items-center justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <Globe className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                                <span className="text-sm text-white truncate">{urlRun.summary}</span>
                              </div>
                              <div className="text-xs text-gray-500 mt-1">
                                {new Date(urlRun.created_date).toLocaleString()}
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2">
                              {isCompleted && (
                                <span className="text-xs px-2 py-1 rounded-lg bg-green-600/20 text-green-400">
                                  {urlRun.total_issues || 0} issues
                                </span>
                              )}
                              
                              {isQueued && (
                                <Button
                                  size="sm"
                                  onClick={() => scanUrlMutation.mutate({ runId: urlRun.id, url: urlRun.summary })}
                                  disabled={scanUrlMutation.isPending}
                                  className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 rounded-lg text-xs h-8"
                                >
                                  <Play className="w-3 h-3 mr-1" />
                                  Scan
                                </Button>
                              )}
                              
                              {isScanning && (
                                <span className="flex items-center gap-2 text-xs text-cyan-400">
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                  Scanning...
                                </span>
                              )}
                              
                              {isCompleted && (
                                <>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => rescanUrlMutation.mutate({ runId: urlRun.id, url: urlRun.summary })}
                                    disabled={rescanUrlMutation.isPending}
                                    className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 h-8 px-2"
                                    title="Rescan URL"
                                  >
                                    <RefreshCw className="w-3.5 h-3.5" />
                                  </Button>
                                  <span className={`text-xs px-2 py-1 rounded-lg ${statusConfig.completed.bg} ${statusConfig.completed.color}`}>
                                    Completed
                                  </span>
                                </>
                              )}
                              
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => {
                                  if (confirm('Are you sure you want to delete this URL scan?')) {
                                    deleteUrlMutation.mutate(urlRun.id);
                                  }
                                }}
                                disabled={isScanning || deleteUrlMutation.isPending}
                                className="text-gray-400 hover:text-red-400 hover:bg-red-500/10 h-8 px-2"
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
                                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full animate-pulse"
                                  style={{ width: '60%' }}
                                />
                              </div>
                              <div className="flex justify-between mt-1.5 text-xs text-gray-500">
                                <span className="text-cyan-400">Fetching</span>
                                <span className="text-cyan-400">Analyzing</span>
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
          <StandaloneIssueList workspaceId={workspaceId} />
        )}

        {activeTab === 'dashboard' && (
          <CodeReviewDashboard projectId="standalone" />
        )}

        {activeTab === 'suggestions' && (
          <AISuggestionsPanel 
            repos={repos} 
            selectedRepoId={selectedRepoId}
            workspaceId={workspaceId}
          />
        )}
      </div>

      {/* Add URL Dialog */}
      <Dialog open={showAddUrl} onOpenChange={setShowAddUrl}>
        <DialogContent className="bg-[#0d1117] border-gray-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg">
                <Globe className="w-5 h-5 text-white" />
              </div>
              Add URL to Scan
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <label className="text-sm font-medium mb-2 block text-gray-300">Website URL</label>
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
                className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent rounded-xl"
              >
                Cancel
              </Button>
              <Button
                onClick={() => addUrlMutation.mutate(newUrl)}
                disabled={addUrlMutation.isPending || !newUrl.trim()}
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 rounded-xl"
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
            <DialogTitle className="text-white flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
                <GitBranch className="w-5 h-5 text-white" />
              </div>
              Add Code Repository
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <label className="text-sm font-medium mb-2 block text-gray-300">Repository URL</label>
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
                className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent rounded-xl"
              >
                Cancel
              </Button>
              <Button
                onClick={() => addRepoMutation.mutate({ project_id: 'standalone', repo_url: repoUrl, workspace_id: workspaceId })}
                disabled={addRepoMutation.isPending || !repoUrl.trim()}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-xl"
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
      <CodeReviewSettings
        workspaceId={workspaceId}
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </div>
  );
}