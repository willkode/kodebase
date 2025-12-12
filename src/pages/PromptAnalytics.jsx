import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft, TrendingUp, AlertTriangle, Star, CheckCircle, XCircle, FileText, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RefactorTemplateModal } from "@/components/RefactorTemplateModal";

export default function PromptAnalytics() {
  const [minUses, setMinUses] = useState(0);
  const [showUnderperforming, setShowUnderperforming] = useState(false);
  const [refactorTemplateId, setRefactorTemplateId] = useState(null);

  const queryClient = useQueryClient();

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
  });

  const { data: statsData, isLoading } = useQuery({
    queryKey: ['prompt-stats', user?.workspace_id],
    queryFn: async () => {
      const response = await base44.functions.invoke('getPromptTemplateStats', {
        workspace_id: user.workspace_id
      });
      return response.data;
    },
    enabled: !!user?.workspace_id,
  });

  const templates = statsData?.templates || [];

  // Filter templates
  const filteredTemplates = templates.filter(tpl => {
    if (tpl.total_uses < minUses) return false;
    
    if (showUnderperforming) {
      const hasLowRating = tpl.avg_rating !== null && tpl.avg_rating < 3.5;
      const hasLowWorkedWell = tpl.worked_well_ratio < 0.6;
      return tpl.total_uses >= 5 && (hasLowRating || hasLowWorkedWell);
    }
    
    return true;
  });

  // Calculate summary stats
  const totalUses = templates.reduce((sum, t) => sum + t.total_uses, 0);
  const avgRatingOverall = templates.filter(t => t.avg_rating !== null).length > 0
    ? templates.filter(t => t.avg_rating !== null).reduce((sum, t) => sum + (t.avg_rating * t.rated_count), 0) / 
      templates.reduce((sum, t) => sum + t.rated_count, 0)
    : null;
  const avgWorkedWell = templates.length > 0
    ? templates.reduce((sum, t) => sum + (t.worked_well_ratio * t.total_uses), 0) / totalUses
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link to={createPageUrl('Settings')}>
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Settings
            </Button>
          </Link>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Prompt Analytics
          </h1>
          <p className="text-gray-400">Track template performance and improve your prompts</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-400">Total Templates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{templates.length}</div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-400">Total Uses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{totalUses}</div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-400">Avg Rating</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold flex items-center gap-2">
                {avgRatingOverall !== null ? avgRatingOverall.toFixed(2) : '—'}
                {avgRatingOverall !== null && <Star className="w-5 h-5 text-yellow-400" />}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-400">Success Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">
                {(avgWorkedWell * 100).toFixed(0)}%
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="bg-gray-800/50 border-gray-700 mb-6">
          <CardContent className="p-4">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-400">Min Uses:</label>
                <select
                  value={minUses}
                  onChange={(e) => setMinUses(Number(e.target.value))}
                  className="px-3 py-1 bg-gray-900 border border-gray-700 rounded text-sm"
                >
                  <option value={0}>All</option>
                  <option value={1}>1+</option>
                  <option value={5}>5+</option>
                  <option value={10}>10+</option>
                  <option value={25}>25+</option>
                </select>
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showUnderperforming}
                  onChange={(e) => setShowUnderperforming(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-red-600"
                />
                <span className="text-sm text-gray-300 flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                  Show only underperforming (5+ uses, &lt;3.5★ or &lt;60% success)
                </span>
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Stats Table */}
        {isLoading ? (
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-8 text-center text-gray-400">
              Loading analytics...
            </CardContent>
          </Card>
        ) : filteredTemplates.length === 0 ? (
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-8 text-center text-gray-400">
              {showUnderperforming 
                ? 'No underperforming templates found. Great job!' 
                : 'No prompt usage yet for this workspace.'}
            </CardContent>
          </Card>
        ) : (
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-900/50">
                    <tr className="border-b border-gray-700">
                      <th className="px-4 py-3 text-left font-semibold">Template</th>
                      <th className="px-4 py-3 text-left font-semibold">Use Case</th>
                      <th className="px-4 py-3 text-left font-semibold">Tool</th>
                      <th className="px-4 py-3 text-center font-semibold">Uses</th>
                      <th className="px-4 py-3 text-center font-semibold">Avg Rating</th>
                      <th className="px-4 py-3 text-center font-semibold">Success</th>
                      <th className="px-4 py-3 text-center font-semibold">Failed</th>
                      <th className="px-4 py-3 text-center font-semibold">Notes</th>
                      <th className="px-4 py-3 text-left font-semibold">Last Used</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTemplates.map((tpl, index) => (
                      <tr key={tpl.template_id} className={`border-b border-gray-700/50 hover:bg-gray-700/30 ${
                        tpl.total_uses >= 5 && (
                          (tpl.avg_rating !== null && tpl.avg_rating < 3.5) || 
                          tpl.worked_well_ratio < 0.6
                        ) ? 'bg-red-900/10' : ''
                      }`}>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{tpl.name}</span>
                            {tpl.total_uses >= 5 && (
                              (tpl.avg_rating !== null && tpl.avg_rating < 3.5) || 
                              tpl.worked_well_ratio < 0.6
                            ) && (
                              <>
                                <Button 
                                  size="sm" 
                                  variant="ghost" 
                                  onClick={() => setRefactorTemplateId(tpl.template_id)}
                                  className="h-6 px-2 text-xs text-orange-400 hover:text-orange-300"
                                >
                                  <Wrench className="w-3 h-3 mr-1" />
                                  Refactor
                                </Button>
                                <Link to={createPageUrl('TemplateImprovement') + `?templateId=${tpl.template_id}`}>
                                  <Button size="sm" variant="ghost" className="h-6 px-2 text-xs text-gray-400 hover:text-gray-300">
                                    Full View
                                  </Button>
                                </Link>
                              </>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-gray-400">{tpl.use_case || '—'}</td>
                        <td className="px-4 py-3 text-gray-400">{tpl.target_tool || '—'}</td>
                        <td className="px-4 py-3 text-center">
                          <span className="px-2 py-1 bg-blue-600/20 text-blue-400 rounded text-xs font-semibold">
                            {tpl.total_uses}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          {tpl.avg_rating !== null ? (
                            <span className="flex items-center justify-center gap-1">
                              <Star className="w-4 h-4 text-yellow-400" />
                              {tpl.avg_rating.toFixed(2)}
                              <span className="text-xs text-gray-500">({tpl.rated_count})</span>
                            </span>
                          ) : (
                            <span className="text-gray-600">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="flex items-center justify-center gap-1">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className={tpl.worked_well_ratio >= 0.6 ? 'text-green-400' : 'text-yellow-400'}>
                              {(tpl.worked_well_ratio * 100).toFixed(0)}%
                            </span>
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="flex items-center justify-center gap-1">
                            <XCircle className="w-4 h-4 text-red-400" />
                            <span className={tpl.worked_poorly_ratio > 0.3 ? 'text-red-400' : 'text-gray-400'}>
                              {(tpl.worked_poorly_ratio * 100).toFixed(0)}%
                            </span>
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          {tpl.notes_count > 0 ? (
                            <span className="flex items-center justify-center gap-1 text-purple-400">
                              <FileText className="w-4 h-4" />
                              {tpl.notes_count}
                            </span>
                          ) : (
                            <span className="text-gray-600">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-gray-400 text-xs">
                          {tpl.last_used_at ? new Date(tpl.last_used_at).toLocaleDateString() : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Refactor Modal */}
      {refactorTemplateId && (
        <RefactorTemplateModal
          templateId={refactorTemplateId}
          onClose={() => setRefactorTemplateId(null)}
          onUpdated={() => {
            setRefactorTemplateId(null);
            queryClient.invalidateQueries(['prompt-stats']);
          }}
        />
      )}
    </div>
  );
}