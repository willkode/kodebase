import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { AlertCircle, CheckCircle2, Clock, XCircle, BarChart3, TrendingUp, Users, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const statusConfig = {
  open: { label: 'Open', color: 'text-gray-400', bg: 'bg-gray-600', icon: Clock },
  in_progress: { label: 'In Progress', color: 'text-blue-400', bg: 'bg-blue-600', icon: Clock },
  resolved: { label: 'Resolved', color: 'text-green-400', bg: 'bg-green-600', icon: CheckCircle2 },
  wont_fix: { label: "Won't Fix", color: 'text-orange-400', bg: 'bg-orange-600', icon: XCircle }
};

const severityConfig = {
  critical: { label: 'Critical', color: 'text-red-400', bg: 'bg-red-600' },
  major: { label: 'Major', color: 'text-yellow-400', bg: 'bg-yellow-600' },
  minor: { label: 'Minor', color: 'text-blue-400', bg: 'bg-blue-600' }
};

export function CodeReviewDashboard({ projectId }) {
  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['code-review-dashboard', projectId],
    queryFn: async () => {
      const response = await base44.functions.invoke('getCodeReviewDashboard', {
        project_id: projectId
      });
      return response.data;
    },
    enabled: !!projectId
  });

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-400">Loading dashboard...</p>
      </div>
    );
  }

  const stats = dashboardData || {
    total_issues: 0,
    by_status: { open: 0, in_progress: 0, resolved: 0, wont_fix: 0 },
    by_severity: { critical: 0, major: 0, minor: 0 },
    by_assignee: [],
    overdue: 0,
    due_soon: 0,
    recent_resolved: 0
  };

  const openIssues = stats.by_status?.open || 0;
  const inProgressIssues = stats.by_status?.in_progress || 0;
  const resolvedIssues = stats.by_status?.resolved || 0;
  const wontFixIssues = stats.by_status?.wont_fix || 0;
  const totalActive = openIssues + inProgressIssues;
  const resolutionRate = stats.total_issues > 0 
    ? Math.round(((resolvedIssues + wontFixIssues) / stats.total_issues) * 100) 
    : 0;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-[#161b22] border-gray-800">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <BarChart3 className="w-5 h-5 text-purple-400" />
              </div>
              <span className="text-xs text-gray-500">Total</span>
            </div>
            <div className="text-3xl font-bold text-white">{stats.total_issues}</div>
            <div className="text-sm text-gray-400 mt-1">Total Issues</div>
          </CardContent>
        </Card>

        <Card className="bg-[#161b22] border-gray-800">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 bg-red-500/20 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-400" />
              </div>
              <span className="text-xs text-gray-500">Active</span>
            </div>
            <div className="text-3xl font-bold text-white">{totalActive}</div>
            <div className="text-sm text-gray-400 mt-1">Open + In Progress</div>
          </CardContent>
        </Card>

        <Card className="bg-[#161b22] border-gray-800">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 bg-green-500/20 rounded-lg">
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <span className="text-xs text-gray-500">Rate</span>
            </div>
            <div className="text-3xl font-bold text-white">{resolutionRate}%</div>
            <div className="text-sm text-gray-400 mt-1">Resolution Rate</div>
          </CardContent>
        </Card>

        <Card className="bg-[#161b22] border-gray-800">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 bg-orange-500/20 rounded-lg">
                <Calendar className="w-5 h-5 text-orange-400" />
              </div>
              <span className="text-xs text-red-400">{stats.overdue > 0 ? 'Overdue!' : ''}</span>
            </div>
            <div className="text-3xl font-bold text-white">{stats.overdue}</div>
            <div className="text-sm text-gray-400 mt-1">Overdue Issues</div>
          </CardContent>
        </Card>
      </div>

      {/* Status & Severity Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* By Status */}
        <Card className="bg-[#161b22] border-gray-800">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4">By Status</h3>
            <div className="space-y-4">
              {Object.entries(statusConfig).map(([key, config]) => {
                const count = stats.by_status?.[key] || 0;
                const percentage = stats.total_issues > 0 ? (count / stats.total_issues) * 100 : 0;
                const Icon = config.icon;
                return (
                  <div key={key}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 ${config.color}`} />
                        <span className="text-sm text-gray-300">{config.label}</span>
                      </div>
                      <span className={`text-sm font-medium ${config.color}`}>{count}</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${config.bg} rounded-full transition-all`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* By Severity */}
        <Card className="bg-[#161b22] border-gray-800">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4">By Severity</h3>
            <div className="space-y-4">
              {Object.entries(severityConfig).map(([key, config]) => {
                const count = stats.by_severity?.[key] || 0;
                const percentage = stats.total_issues > 0 ? (count / stats.total_issues) * 100 : 0;
                return (
                  <div key={key}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <AlertCircle className={`w-4 h-4 ${config.color}`} />
                        <span className="text-sm text-gray-300">{config.label}</span>
                      </div>
                      <span className={`text-sm font-medium ${config.color}`}>{count}</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${config.bg} rounded-full transition-all`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Assignee Breakdown */}
      {stats.by_assignee && stats.by_assignee.length > 0 && (
        <Card className="bg-[#161b22] border-gray-800">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-5 h-5 text-purple-400" />
              <h3 className="text-lg font-semibold text-white">By Assignee</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {stats.by_assignee.map((assignee, idx) => (
                <div key={idx} className="p-4 bg-[#0d1117] rounded-xl border border-gray-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
                      <span className="text-purple-400 font-medium">
                        {assignee.email?.charAt(0).toUpperCase() || '?'}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white truncate">
                        {assignee.email?.split('@')[0] || 'Unassigned'}
                      </div>
                      <div className="text-xs text-gray-500">
                        {assignee.count} issue{assignee.count !== 1 ? 's' : ''}
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {assignee.open > 0 && (
                        <span className="text-xs px-2 py-1 bg-gray-600/20 text-gray-400 rounded">
                          {assignee.open} open
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-[#161b22] border-gray-800">
          <CardContent className="p-5 text-center">
            <div className="text-2xl font-bold text-yellow-400">{stats.due_soon || 0}</div>
            <div className="text-sm text-gray-400 mt-1">Due This Week</div>
          </CardContent>
        </Card>
        <Card className="bg-[#161b22] border-gray-800">
          <CardContent className="p-5 text-center">
            <div className="text-2xl font-bold text-green-400">{stats.recent_resolved || 0}</div>
            <div className="text-sm text-gray-400 mt-1">Resolved This Week</div>
          </CardContent>
        </Card>
        <Card className="bg-[#161b22] border-gray-800">
          <CardContent className="p-5 text-center">
            <div className="text-2xl font-bold text-red-400">{stats.by_severity?.critical || 0}</div>
            <div className="text-sm text-gray-400 mt-1">Critical Issues</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}