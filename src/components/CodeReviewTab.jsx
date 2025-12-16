import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Play, Plus, AlertCircle, CheckCircle2, Clock, Code2, Bug, Zap, Shield, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CodeReviewIssueList } from "@/components/CodeReviewIssueList";
import toast from "react-hot-toast";

export function CodeReviewTab({ projectId }) {
  const [showAddRepo, setShowAddRepo] = useState(false);
  const [repoUrl, setRepoUrl] = useState('');
  const [selectedRepoId, setSelectedRepoId] = useState(null);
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
  const issueCounts = summary?.issue_counts || { critical: 0, major: 0, minor: 0, total: 0 };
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
      {/* Header & Controls */}
      <Card className="bg-[#161b22] border-gray-800">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-white">
              <Bug className="w-5 h-5 text-purple-400" />
              AI Code Review
            </CardTitle>
            <Button
              size="sm"
              onClick={() => setShowAddRepo(true)}
              variant="outline"
              className="border-gray-700 text-white hover:bg-white/5 bg-transparent"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Repository
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {repos.length > 0 ? (
            <>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="text-sm text-gray-400 mb-2 block">Repository</label>
                  <Select
                    value={activeRepoId || ''}
                    onValueChange={setSelectedRepoId}
                  >
                    <SelectTrigger className="bg-[#0d1117] border-gray-700 text-white">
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
                <div className="flex items-end">
                  <Button
                    onClick={handleStartReview}
                    disabled={startReviewMutation.isPending || latestRun?.status === 'running' || latestRun?.status === 'queued'}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    {latestRun?.status === 'running' || latestRun?.status === 'queued' ? 'Review in progress...' : 'Run Code Review'}
                  </Button>
                </div>
              </div>

              {latestRun && (
                <div className="pt-4 border-t border-gray-700">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-400">Last Review:</span>
                      <span className={`text-xs px-2 py-1 rounded ${statusConfig[latestRun.status]?.bg} ${statusConfig[latestRun.status]?.color}`}>
                        {statusConfig[latestRun.status]?.label}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(latestRun.created_date).toLocaleString()}
                      </span>
                    </div>
                    {latestRun.model_used && (
                      <span className="text-xs text-gray-500">
                        Model: {latestRun.model_used}
                      </span>
                    )}
                  </div>
                  
                  {latestRun.summary && (
                    <p className="text-sm text-gray-400 mb-4">{latestRun.summary}</p>
                  )}

                  {latestRun.status === 'completed' && (
                    <div className="grid grid-cols-3 gap-4">
                      <Card className="bg-red-600/10 border-red-500/30">
                        <CardContent className="p-4 text-center">
                          <AlertCircle className="w-6 h-6 text-red-400 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-red-400">{issueCounts.critical}</div>
                          <div className="text-xs text-gray-400">Critical</div>
                        </CardContent>
                      </Card>
                      <Card className="bg-yellow-600/10 border-yellow-500/30">
                        <CardContent className="p-4 text-center">
                          <AlertCircle className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-yellow-400">{issueCounts.major}</div>
                          <div className="text-xs text-gray-400">Major</div>
                        </CardContent>
                      </Card>
                      <Card className="bg-blue-600/10 border-blue-500/30">
                        <CardContent className="p-4 text-center">
                          <AlertCircle className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-blue-400">{issueCounts.minor}</div>
                          <div className="text-xs text-gray-400">Minor</div>
                        </CardContent>
                      </Card>
                    </div>
                  )}
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-8 text-gray-400">
              <Code2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm mb-4">No repositories configured yet</p>
              <Button onClick={() => setShowAddRepo(true)} className="bg-purple-600 hover:bg-purple-700">
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Repository
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Issue List */}
      {latestRun?.status === 'completed' && activeRepoId && (
        <CodeReviewIssueList projectId={projectId} repoId={activeRepoId} />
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
    </div>
  );
}