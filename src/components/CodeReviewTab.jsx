import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Play, Plus, AlertCircle, CheckCircle2, Clock, Code2, Bug, Zap, Shield, Package, Settings, GitBranch, Globe, Loader2, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CodeReviewIssueList } from "@/components/CodeReviewIssueList";
import { CodeReviewSettings } from "@/components/CodeReviewSettings";
import { CICDIntegrationPanel } from "@/components/CICDIntegrationPanel";
import { CodeReviewDashboard } from "@/components/CodeReviewDashboard";
import toast from "react-hot-toast";

export function CodeReviewTab({ projectId, workspaceId }) {
  const [showAddRepo, setShowAddRepo] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showCICD, setShowCICD] = useState(false);
  const [showAddUrl, setShowAddUrl] = useState(false);
  const [repoUrl, setRepoUrl] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [selectedRepoId, setSelectedRepoId] = useState(null);
  const [scanningUrlId, setScanningUrlId] = useState(null);
  const [activeTab, setActiveTab] = useState('review');
  const queryClient = useQueryClient();

  const { data: summary, isLoading } = useQuery({
    queryKey: ['code-review-summary', projectId, selectedRepoId],
    queryFn: async () => {
      const response = await base44.functions.invoke('getCodeReviewSummary', {
        project_id: projectId,
        repo_id: selectedRepoId || undefined
      });
      return response.data;
    },
    enabled: !!projectId,
    refetchInterval: (data) => {
      // Poll while review is running
      if (data?.latest_run?.status === 'running' || data?.latest_run?.status === 'queued') {
        return 3000;
      }
      return false;
    }
  });

  const addRepoMutation = useMutation({
    mutationFn: async (data) => {
      const response = await base44.functions.invoke('attachCodeRepo', data);
      return response.data;
    },
    onSuccess: () => {
      toast.success('Repository added');
      setShowAddRepo(false);
      setRepoUrl('');
      queryClient.invalidateQueries(['code-review-summary']);
    },
    onError: () => {
      toast.error('Failed to add repository');
    }
  });

  const startReviewMutation = useMutation({
    mutationFn: async (repoId) => {
      const response = await base44.functions.invoke('startCodeReview', {
        repo_id: repoId
      });
      return response.data;
    },
    onSuccess: () => {
      toast.success('Code review started');
      queryClient.invalidateQueries(['code-review-summary']);
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Failed to start review');
    }
  });

  const { data: scannedUrls = [] } = useQuery({
    queryKey: ['scanned-urls', projectId],
    queryFn: () => base44.entities.CodeReviewRun.filter({ project_id: projectId, repo_id: 'url_scan' }, '-created_date'),
    enabled: !!projectId,
    refetchInterval: scanningUrlId ? 3000 : false
  });

  const addUrlMutation = useMutation({
    mutationFn: async (url) => {
      const response = await base44.entities.CodeReviewRun.create({
        workspace_id: workspaceId,
        project_id: projectId,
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
      queryClient.invalidateQueries(['scanned-urls']);
    },
    onError: () => {
      toast.error('Failed to add URL');
    }
  });

  const scanUrlMutation = useMutation({
    mutationFn: async ({ runId, url }) => {
      setScanningUrlId(runId);
      const response = await base44.functions.invoke('scanUrlForReview', {
        project_id: projectId,
        url: url,
        run_id: runId
      });
      return response.data;
    },
    onSuccess: () => {
      toast.success('URL scan completed');
      setScanningUrlId(null);
      queryClient.invalidateQueries(['scanned-urls']);
      queryClient.invalidateQueries(['code-review-summary']);
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Failed to scan URL');
      setScanningUrlId(null);
    }
  });

  const handleAddRepo = () => {
    if (!repoUrl.trim()) {
      toast.error('Please enter a repository URL');
      return;
    }
    addRepoMutation.mutate({ project_id: projectId, repo_url: repoUrl });
  };

  const handleStartReview = () => {
    const repoId = selectedRepoId || summary?.repos[0]?.id;
    if (!repoId) {
      toast.error('No repository selected');
      return;
    }
    startReviewMutation.mutate(repoId);
  };

  const repos = summary?.repos || [];
  const latestRun = summary?.latest_run;
  const urlScanRun = summary?.url_scan_run;
  const issueCounts = summary?.issue_counts || { critical: 0, major: 0, minor: 0, total: 0 };
  const urlScanIssueCounts = summary?.url_scan_issue_counts || { critical: 0, major: 0, minor: 0, total: 0 };
  const categoryCounts = summary?.category_counts || {};

  const activeRepoId = selectedRepoId || repos[0]?.id;

  const statusConfig = {
    queued: { label: 'Queued', color: 'text-gray-400', bg: 'bg-gray-600/20' },
    running: { label: 'Running', color: 'text-blue-400', bg: 'bg-blue-600/20' },
    completed: { label: 'Completed', color: 'text-green-400', bg: 'bg-green-600/20' },
    failed: { label: 'Failed', color: 'text-red-400', bg: 'bg-red-600/20' }
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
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
          Code Review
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
      </div>

      {activeTab === 'dashboard' && (
        <CodeReviewDashboard projectId={projectId} />
      )}

      {activeTab === 'review' && (
      <>
      {/* Header & Controls */}
      <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden">
        {/* Gradient top bar */}
        <div className="h-1 bg-gradient-to-r from-purple-500 to-pink-500" />
        
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
                <Bug className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">AI Code Review</h2>
                <p className="text-sm text-gray-400">Analyze your codebase for issues</p>
              </div>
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
              <Button
                size="sm"
                onClick={() => setShowCICD(true)}
                variant="ghost"
                className="text-gray-400 hover:text-white hover:bg-white/5"
                title="CI/CD Integration"
              >
                <GitBranch className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                onClick={() => setShowAddUrl(true)}
                variant="outline"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 bg-transparent rounded-xl"
              >
                <Globe className="w-4 h-4 mr-2" />
                Add URL
              </Button>
              <Button
                size="sm"
                onClick={() => setShowAddRepo(true)}
                variant="outline"
                className="border-gray-700 text-white hover:bg-white/5 bg-transparent rounded-xl"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Repository
              </Button>
            </div>
          </div>

          {repos.length > 0 ? (
            <>
              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <label className="text-sm text-gray-400 mb-2 block">Repository</label>
                  <Select
                    value={activeRepoId || ''}
                    onValueChange={setSelectedRepoId}
                  >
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
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 h-12 px-6 rounded-xl shadow-lg shadow-purple-500/20"
                >
                  <Play className="w-4 h-4 mr-2" />
                  {latestRun?.status === 'running' || latestRun?.status === 'queued' ? 'Review in progress...' : 'Run Code Review'}
                </Button>
              </div>

              {latestRun && (
                <div className="mt-6 pt-6 border-t border-gray-800">
                  {/* Progress Bar for Running/Queued Status */}
                  {(latestRun.status === 'running' || latestRun.status === 'queued') && (
                    <div className="mb-6 p-4 bg-[#0d1117] rounded-xl border border-purple-500/30">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Loader2 className="w-4 h-4 text-purple-400 animate-spin" />
                          <span className="text-sm font-medium text-white">
                            {latestRun.status === 'queued' ? 'Preparing review...' : 'Analyzing codebase...'}
                          </span>
                        </div>
                        <span className="text-xs text-gray-400">
                          {latestRun.status === 'queued' ? 'Step 1 of 4' : 'Step 2 of 4'}
                        </span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500 animate-pulse"
                          style={{ width: latestRun.status === 'queued' ? '25%' : '60%' }}
                        />
                      </div>
                      <div className="flex justify-between mt-3 text-xs text-gray-500">
                        <span className={latestRun.status === 'queued' || latestRun.status === 'running' ? 'text-purple-400' : ''}>Queue</span>
                        <span className={latestRun.status === 'running' ? 'text-purple-400' : ''}>Fetch Code</span>
                        <span>Analyze</span>
                        <span>Complete</span>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-400">Last Review:</span>
                      <span className={`text-xs px-3 py-1.5 rounded-lg font-medium ${statusConfig[latestRun.status]?.bg} ${statusConfig[latestRun.status]?.color}`}>
                        {statusConfig[latestRun.status]?.label}
                      </span>
                      <span className="text-sm text-gray-500">
                        {new Date(latestRun.created_date).toLocaleString()}
                      </span>
                    </div>
                    {latestRun.model_used && (
                      <span className="text-sm text-gray-500">
                        Model: <span className="text-gray-300">{latestRun.model_used}</span>
                      </span>
                    )}
                  </div>
                  
                  {latestRun.summary && (
                    <p className="text-sm text-gray-300 mb-6 p-4 bg-[#0d1117] rounded-xl border border-gray-800">{latestRun.summary}</p>
                  )}

                  {latestRun.status === 'completed' && (
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-5 bg-[#0d1117] rounded-xl border border-red-500/30 text-center">
                        <AlertCircle className="w-8 h-8 text-red-400 mx-auto mb-3" />
                        <div className="text-3xl font-bold text-white mb-1">{issueCounts.critical}</div>
                        <div className="text-sm text-red-400">Critical</div>
                      </div>
                      <div className="p-5 bg-[#0d1117] rounded-xl border border-yellow-500/30 text-center">
                        <AlertCircle className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
                        <div className="text-3xl font-bold text-white mb-1">{issueCounts.major}</div>
                        <div className="text-sm text-yellow-400">Major</div>
                      </div>
                      <div className="p-5 bg-[#0d1117] rounded-xl border border-blue-500/30 text-center">
                        <AlertCircle className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                        <div className="text-3xl font-bold text-white mb-1">{issueCounts.minor}</div>
                        <div className="text-sm text-blue-400">Minor</div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          ) : scannedUrls.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                <Code2 className="w-8 h-8 text-purple-400" />
              </div>
              <p className="text-gray-300 mb-2">No repositories configured yet</p>
              <p className="text-sm text-gray-500 mb-6">Connect a GitHub repository or add a URL to start analyzing code</p>
              <div className="flex gap-3 justify-center">
                <Button onClick={() => setShowAddUrl(true)} variant="outline" className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 bg-transparent rounded-xl px-6">
                  <Globe className="w-4 h-4 mr-2" />
                  Add URL
                </Button>
                <Button onClick={() => setShowAddRepo(true)} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-xl px-6">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Repository
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Issue List */}
      {latestRun?.status === 'completed' && activeRepoId && (
        <CodeReviewIssueList projectId={projectId} repoId={activeRepoId} />
      )}

      {/* Scanned URLs List */}
      {scannedUrls.length > 0 && (
        <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-cyan-500 to-blue-500" />
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">URL Scans</h3>
                  <p className="text-sm text-gray-400">{scannedUrls.length} URL{scannedUrls.length > 1 ? 's' : ''} added</p>
                </div>
              </div>
              <Button
                size="sm"
                onClick={() => setShowAddUrl(true)}
                variant="outline"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 bg-transparent rounded-lg"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add URL
              </Button>
            </div>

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
                          <span className={`text-xs px-2 py-1 rounded-lg ${statusConfig.completed.bg} ${statusConfig.completed.color}`}>
                            Completed
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* Progress bar for scanning */}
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
          </div>
        </div>
      )}

      {/* Add Repo Dialog */}
      <Dialog open={showAddRepo} onOpenChange={setShowAddRepo}>
        <DialogContent className="bg-[#0d1117] border-gray-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-white">Add Code Repository</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block text-gray-300">Repository URL</label>
              <Input
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/username/repo"
                className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500"
              />
              <p className="text-xs text-gray-400 mt-2">
                Currently supports GitHub repositories. GitLab and Bitbucket coming soon.
              </p>
            </div>
            <div className="flex gap-2 justify-end pt-4">
              <Button variant="outline" onClick={() => setShowAddRepo(false)} className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent">
                Cancel
              </Button>
              <Button
                onClick={handleAddRepo}
                disabled={addRepoMutation.isPending}
                className="bg-purple-600 hover:bg-purple-700"
              >
                {addRepoMutation.isPending ? 'Adding...' : 'Add Repository'}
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

      {/* CI/CD Integration Panel */}
      <CICDIntegrationPanel
        workspaceId={workspaceId}
        repoId={activeRepoId}
        isOpen={showCICD}
        onClose={() => setShowCICD(false)}
      />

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
                Add a URL to the list, then click "Scan" to analyze it for issues.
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
    </>
    )}
    </div>
  );
}