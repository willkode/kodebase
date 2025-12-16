import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  Bug, Plus, Globe, Play, Settings, GitBranch, Loader2, 
  AlertCircle, Code2, BarChart3, Sparkles, ArrowLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StandaloneIssueList } from "@/components/StandaloneIssueList";
import { CodeReviewSettings } from "@/components/CodeReviewSettings";
import { CodeReviewDashboard } from "@/components/CodeReviewDashboard";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import toast from "react-hot-toast";

export default function CodeReview() {
  const [showAddUrl, setShowAddUrl] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [newUrl, setNewUrl] = useState('');
  const [scanningUrlId, setScanningUrlId] = useState(null);
  const [activeTab, setActiveTab] = useState('review');
  const [workspaceId, setWorkspaceId] = useState(null);
  const queryClient = useQueryClient();

  // Get or create a default workspace for standalone code review
  const { data: user } = useQuery({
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
      const response = await base44.functions.invoke('scanUrlForReview', {
        project_id: 'standalone',
        url: url,
        run_id: runId
      });
      return response.data;
    },
    onSuccess: () => {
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

  const statusConfig = {
    queued: { label: 'Queued', color: 'text-gray-400', bg: 'bg-gray-600/20' },
    running: { label: 'Running', color: 'text-blue-400', bg: 'bg-blue-600/20' },
    completed: { label: 'Completed', color: 'text-green-400', bg: 'bg-green-600/20' },
    failed: { label: 'Failed', color: 'text-red-400', bg: 'bg-red-600/20' }
  };

  const completedScans = scannedUrls.filter(u => u.status === 'completed');
  const totalIssues = completedScans.reduce((sum, u) => sum + (u.total_issues || 0), 0);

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
                                <span className={`text-xs px-2 py-1 rounded-lg ${statusConfig.completed.bg} ${statusConfig.completed.color}`}>
                                  Completed
                                </span>
                              )}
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

      {/* Custom Rules Settings */}
      <CodeReviewSettings
        workspaceId={workspaceId}
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </div>
  );
}