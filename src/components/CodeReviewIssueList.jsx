import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AlertCircle, ChevronRight, Filter, Sparkles, ArrowUpDown, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CodeReviewIssueDetail } from "@/components/CodeReviewIssueDetail";
import toast from "react-hot-toast";

export function CodeReviewIssueList({ projectId, repoId }) {
  const [selectedIssueId, setSelectedIssueId] = useState(null);
  const [severityFilter, setSeverityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('open');
  const [sortBy, setSortBy] = useState('priority');
  const queryClient = useQueryClient();

  const { data: issuesData, isLoading } = useQuery({
    queryKey: ['code-review-issues', projectId, repoId, severityFilter, categoryFilter, statusFilter],
    queryFn: async () => {
      const response = await base44.functions.invoke('listCodeReviewIssues', {
        project_id: projectId,
        repo_id: repoId,
        severity: severityFilter !== 'all' ? severityFilter : undefined,
        category: categoryFilter !== 'all' ? categoryFilter : undefined,
        status: statusFilter !== 'all' ? statusFilter : undefined
      });
      return response.data;
    },
    enabled: !!projectId && !!repoId
  });

  const rawIssues = issuesData?.issues || [];
  
  // Sort issues based on selected sort option
  const issues = [...rawIssues].sort((a, b) => {
    if (sortBy === 'priority') {
      const priorityA = a.manual_priority_override || a.ai_priority_score || 0;
      const priorityB = b.manual_priority_override || b.ai_priority_score || 0;
      return priorityB - priorityA; // Higher priority first
    } else if (sortBy === 'fix_order') {
      return (a.suggested_fix_order || 999) - (b.suggested_fix_order || 999);
    } else if (sortBy === 'severity') {
      const severityOrder = { critical: 0, major: 1, minor: 2 };
      return severityOrder[a.severity] - severityOrder[b.severity];
    }
    return 0;
  });

  const prioritizeMutation = useMutation({
    mutationFn: async () => {
      const response = await base44.functions.invoke('prioritizeIssues', {
        project_id: projectId
      });
      return response.data;
    },
    onSuccess: (data) => {
      toast.success(`Prioritized ${data.updated} issues`);
      queryClient.invalidateQueries(['code-review-issues']);
    },
    onError: () => {
      toast.error('Failed to prioritize issues');
    }
  });

  const severityColors = {
    critical: 'text-red-400 bg-red-600/20 border-red-500/30',
    major: 'text-yellow-400 bg-yellow-600/20 border-yellow-500/30',
    minor: 'text-blue-400 bg-blue-600/20 border-blue-500/30'
  };

  const categoryIcons = {
    security: '🔒',
    performance: '⚡',
    architecture: '🏗️',
    style: '🎨',
    testing: '🧪',
    ux: '👤',
    other: '📝'
  };

  const statusConfig = {
    open: { label: 'Open', color: 'text-gray-400 bg-gray-600/20 border-gray-500/30' },
    in_progress: { label: 'In Progress', color: 'text-blue-400 bg-blue-600/20 border-blue-500/30' },
    resolved: { label: 'Resolved', color: 'text-green-400 bg-green-600/20 border-green-500/30' },
    wont_fix: { label: "Won't Fix", color: 'text-orange-400 bg-orange-600/20 border-orange-500/30' }
  };

  return (
    <>
      <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-gray-800">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <AlertCircle className="w-5 h-5 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Issues Found ({issues.length})</h3>
              <Button
                onClick={() => prioritizeMutation.mutate()}
                disabled={prioritizeMutation.isPending || issues.length === 0}
                size="sm"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg text-xs h-8"
              >
                {prioritizeMutation.isPending ? (
                  <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                )}
                AI Prioritize
              </Button>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <ArrowUpDown className="w-4 h-4 text-gray-500" />
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="bg-[#0d1117] border-gray-700 w-36 h-10 rounded-lg text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#161b22] border-gray-700">
                  <SelectItem value="priority" className="text-white">By Priority</SelectItem>
                  <SelectItem value="fix_order" className="text-white">Fix Order</SelectItem>
                  <SelectItem value="severity" className="text-white">By Severity</SelectItem>
                </SelectContent>
              </Select>
              <Filter className="w-4 h-4 text-gray-500" />
              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="bg-[#0d1117] border-gray-700 w-36 h-10 rounded-lg text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#161b22] border-gray-700">
                  <SelectItem value="all" className="text-white">All Severity</SelectItem>
                  <SelectItem value="critical" className="text-white">Critical</SelectItem>
                  <SelectItem value="major" className="text-white">Major</SelectItem>
                  <SelectItem value="minor" className="text-white">Minor</SelectItem>
                </SelectContent>
              </Select>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="bg-[#0d1117] border-gray-700 w-36 h-10 rounded-lg text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#161b22] border-gray-700">
                  <SelectItem value="all" className="text-white">All Categories</SelectItem>
                  <SelectItem value="security" className="text-white">Security</SelectItem>
                  <SelectItem value="performance" className="text-white">Performance</SelectItem>
                  <SelectItem value="architecture" className="text-white">Architecture</SelectItem>
                  <SelectItem value="style" className="text-white">Style</SelectItem>
                  <SelectItem value="testing" className="text-white">Testing</SelectItem>
                  <SelectItem value="ux" className="text-white">UX</SelectItem>
                  <SelectItem value="other" className="text-white">Other</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="bg-[#0d1117] border-gray-700 w-32 h-10 rounded-lg text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#161b22] border-gray-700">
                  <SelectItem value="all" className="text-white">All Status</SelectItem>
                  <SelectItem value="open" className="text-white">Open</SelectItem>
                  <SelectItem value="in_progress" className="text-white">In Progress</SelectItem>
                  <SelectItem value="resolved" className="text-white">Resolved</SelectItem>
                  <SelectItem value="wont_fix" className="text-white">Won't Fix</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-gray-400">Loading issues...</p>
            </div>
          ) : issues.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-green-500/10 flex items-center justify-center">
                <AlertCircle className="w-8 h-8 text-green-400" />
              </div>
              <p className="text-gray-300 mb-2">No issues found</p>
              <p className="text-sm text-gray-500">Great job! Your code is looking clean.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {issues.map(issue => (
                <button
                  key={issue.id}
                  onClick={() => setSelectedIssueId(issue.id)}
                  className="w-full text-left p-5 bg-[#0d1117] rounded-xl border border-gray-800 hover:border-purple-500/50 transition-all group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        {/* Priority Score Badge */}
                        {(issue.manual_priority_override || issue.ai_priority_score) && (
                          <span className={`text-xs px-2 py-1 rounded-lg border font-bold ${
                            (issue.manual_priority_override || issue.ai_priority_score) >= 80 
                              ? 'bg-red-500/20 text-red-400 border-red-500/30' 
                              : (issue.manual_priority_override || issue.ai_priority_score) >= 60 
                                ? 'bg-orange-500/20 text-orange-400 border-orange-500/30'
                                : (issue.manual_priority_override || issue.ai_priority_score) >= 40
                                  ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                                  : 'bg-blue-500/20 text-blue-400 border-blue-500/30'
                          }`}>
                            P{issue.manual_priority_override || issue.ai_priority_score}
                          </span>
                        )}
                        {issue.suggested_fix_order && (
                          <span className="text-xs px-2 py-1 bg-purple-500/20 text-purple-400 rounded-lg border border-purple-500/30">
                            #{issue.suggested_fix_order}
                          </span>
                        )}
                        <span className={`text-xs px-2.5 py-1 rounded-lg border font-medium ${severityColors[issue.severity]}`}>
                          {issue.severity}
                        </span>
                        <span className="text-xs px-2.5 py-1 bg-gray-800 text-gray-300 rounded-lg border border-gray-700">
                          {categoryIcons[issue.category]} {issue.category}
                        </span>
                        <span className={`text-xs px-2.5 py-1 rounded-lg border font-medium ${statusConfig[issue.status]?.color || statusConfig.open.color}`}>
                          {statusConfig[issue.status]?.label || 'Open'}
                        </span>
                        {issue.fix_complexity && (
                          <span className={`text-xs px-2 py-1 rounded-lg border ${
                            issue.fix_complexity === 'simple' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                            issue.fix_complexity === 'moderate' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                            'bg-red-500/20 text-red-400 border-red-500/30'
                          }`}>
                            {issue.fix_complexity === 'simple' ? '⚡' : issue.fix_complexity === 'moderate' ? '⚙️' : '🔧'}
                          </span>
                        )}
                        {issue.assigned_to && (
                          <span className="text-xs px-2.5 py-1 bg-purple-500/20 text-purple-400 rounded-lg border border-purple-500/30">
                            👤 {issue.assigned_to.split('@')[0]}
                          </span>
                        )}
                        {issue.due_date && (
                          <span className="text-xs px-2.5 py-1 bg-gray-800 text-gray-300 rounded-lg border border-gray-700">
                            📅 {new Date(issue.due_date).toLocaleDateString()}
                          </span>
                        )}
                        {issue.task_id && (
                          <span className="text-xs px-2.5 py-1 bg-green-500/20 text-green-400 rounded-lg border border-green-500/30">
                            ✓ Task created
                          </span>
                        )}
                      </div>
                      <h4 className="font-medium text-white">{issue.title}</h4>
                      <div className="flex items-center gap-3">
                        <p className="text-sm text-gray-400">{issue.file_path}</p>
                        {issue.dependencies && issue.dependencies.length > 0 && (
                          <span className="text-xs text-amber-400">⚠️ {issue.dependencies.length} dependencies</span>
                        )}
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-purple-400 transition-colors mt-1" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Issue Detail Drawer */}
      <CodeReviewIssueDetail
        issueId={selectedIssueId}
        isOpen={!!selectedIssueId}
        onClose={() => setSelectedIssueId(null)}
      />
    </>
  );
}