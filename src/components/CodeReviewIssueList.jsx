import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { AlertCircle, ChevronRight, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CodeReviewIssueDetail } from "@/components/CodeReviewIssueDetail";

export function CodeReviewIssueList({ projectId, repoId }) {
  const [selectedIssueId, setSelectedIssueId] = useState(null);
  const [severityFilter, setSeverityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('open');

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

  const issues = issuesData?.issues || [];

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

  return (
    <>
      <Card className="bg-gray-800/50 border-gray-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-purple-400" />
              Issues Found ({issues.length})
            </CardTitle>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="bg-gray-900 border-gray-700 w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="all">All Severity</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="major">Major</SelectItem>
                  <SelectItem value="minor">Minor</SelectItem>
                </SelectContent>
              </Select>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="bg-gray-900 border-gray-700 w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="security">Security</SelectItem>
                  <SelectItem value="performance">Performance</SelectItem>
                  <SelectItem value="architecture">Architecture</SelectItem>
                  <SelectItem value="style">Style</SelectItem>
                  <SelectItem value="testing">Testing</SelectItem>
                  <SelectItem value="ux">UX</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="bg-gray-900 border-gray-700 w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="ignored">Ignored</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8 text-gray-400">
              Loading issues...
            </div>
          ) : issues.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <AlertCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">No issues found with current filters</p>
            </div>
          ) : (
            <div className="space-y-2">
              {issues.map(issue => (
                <button
                  key={issue.id}
                  onClick={() => setSelectedIssueId(issue.id)}
                  className="w-full text-left p-4 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-purple-500 transition-all group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-xs px-2 py-0.5 rounded border ${severityColors[issue.severity]}`}>
                          {issue.severity}
                        </span>
                        <span className="text-xs px-2 py-0.5 bg-gray-700 rounded">
                          {categoryIcons[issue.category]} {issue.category}
                        </span>
                        {issue.task_id && (
                          <span className="text-xs px-2 py-0.5 bg-green-600/20 text-green-400 rounded">
                            ✓ Task created
                          </span>
                        )}
                      </div>
                      <h4 className="font-medium">{issue.title}</h4>
                      <p className="text-xs text-gray-400">{issue.file_path}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-purple-400 transition-colors mt-1" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Issue Detail Drawer */}
      <CodeReviewIssueDetail
        issueId={selectedIssueId}
        isOpen={!!selectedIssueId}
        onClose={() => setSelectedIssueId(null)}
      />
    </>
  );
}