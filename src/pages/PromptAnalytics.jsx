import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft, TrendingUp, AlertTriangle, Star, CheckCircle, XCircle, FileText, Wrench, BarChart3, Activity, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RefactorTemplateModal } from "@/components/RefactorTemplateModal";
import { motion } from "framer-motion";
import NoIndex from "@/components/seo/NoIndex";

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

  const filteredTemplates = templates.filter(tpl => {
    if (tpl.total_uses < minUses) return false;
    
    if (showUnderperforming) {
      const hasLowRating = tpl.avg_rating !== null && tpl.avg_rating < 3.5;
      const hasLowWorkedWell = tpl.worked_well_ratio < 0.6;
      return tpl.total_uses >= 5 && (hasLowRating || hasLowWorkedWell);
    }
    
    return true;
  });

  const totalUses = templates.reduce((sum, t) => sum + t.total_uses, 0);
  const avgRatingOverall = templates.filter(t => t.avg_rating !== null).length > 0
    ? templates.filter(t => t.avg_rating !== null).reduce((sum, t) => sum + (t.avg_rating * t.rated_count), 0) / 
      templates.reduce((sum, t) => sum + t.rated_count, 0)
    : null;
  const avgWorkedWell = templates.length > 0 && totalUses > 0
    ? templates.reduce((sum, t) => sum + (t.worked_well_ratio * t.total_uses), 0) / totalUses
    : 0;

  const statCards = [
    {
      label: 'Total Templates',
      value: templates.length,
      icon: FileText,
      color: 'from-blue-600 to-cyan-600',
      bgColor: 'from-blue-600/20 to-cyan-600/20'
    },
    {
      label: 'Total Uses',
      value: totalUses,
      icon: Activity,
      color: 'from-purple-600 to-pink-600',
      bgColor: 'from-purple-600/20 to-pink-600/20'
    },
    {
      label: 'Avg Rating',
      value: avgRatingOverall !== null ? avgRatingOverall.toFixed(1) : '—',
      icon: Star,
      color: 'from-yellow-600 to-orange-600',
      bgColor: 'from-yellow-600/20 to-orange-600/20',
      suffix: avgRatingOverall !== null ? '★' : ''
    },
    {
      label: 'Success Rate',
      value: `${(avgWorkedWell * 100).toFixed(0)}%`,
      icon: Zap,
      color: 'from-green-600 to-emerald-600',
      bgColor: 'from-green-600/20 to-emerald-600/20'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <NoIndex />
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link to={createPageUrl('Settings')}>
              <Button variant="ghost" className="mb-4 text-gray-400 hover:text-white hover:bg-white/5">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Settings
              </Button>
            </Link>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white">
                  Prompt Analytics
                </h1>
                <p className="text-gray-400 mt-1">Track template performance and improve your prompts</p>
              </div>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {statCards.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="bg-[#0d1117] border-gray-800 overflow-hidden">
                  <div className={`h-1 bg-gradient-to-r ${stat.color}`} />
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-gray-400">{stat.label}</span>
                      <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.bgColor}`}>
                        <stat.icon className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-white">
                      {stat.value}{stat.suffix}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Filters */}
          <div className="bg-[#0d1117] border border-gray-800 rounded-2xl p-4 mb-6">
            <div className="flex items-center gap-6 flex-wrap">
              <div className="flex items-center gap-3">
                <label className="text-sm text-gray-400">Min Uses:</label>
                <select
                  value={minUses}
                  onChange={(e) => setMinUses(Number(e.target.value))}
                  className="px-4 py-2 bg-[#161b22] border border-gray-700 rounded-lg text-sm text-white focus:outline-none focus:border-purple-500"
                >
                  <option value={0}>All</option>
                  <option value={1}>1+</option>
                  <option value={5}>5+</option>
                  <option value={10}>10+</option>
                  <option value={25}>25+</option>
                </select>
              </div>

              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={showUnderperforming}
                    onChange={(e) => setShowUnderperforming(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-10 h-6 bg-gray-700 rounded-full peer-checked:bg-red-600 transition-colors" />
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full peer-checked:translate-x-4 transition-transform" />
                </div>
                <span className="text-sm text-gray-300 flex items-center gap-2 group-hover:text-white transition-colors">
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                  Show only underperforming (5+ uses, &lt;3.5★ or &lt;60% success)
                </span>
              </label>
            </div>
          </div>

          {/* Stats Table */}
          {isLoading ? (
            <Card className="bg-[#0d1117] border-gray-800">
              <CardContent className="p-12 text-center">
                <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-gray-400">Loading analytics...</p>
              </CardContent>
            </Card>
          ) : filteredTemplates.length === 0 ? (
            <Card className="bg-[#0d1117] border-gray-800">
              <CardContent className="p-12 text-center">
                <TrendingUp className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">
                  {showUnderperforming ? 'No underperforming templates' : 'No prompt usage yet'}
                </h3>
                <p className="text-gray-400">
                  {showUnderperforming 
                    ? 'Great job! All your templates are performing well.' 
                    : 'Start using prompts to see analytics here.'}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="bg-[#0d1117] border border-gray-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-800 bg-[#161b22]">
                      <th className="px-4 py-4 text-left font-semibold text-gray-300">Template</th>
                      <th className="px-4 py-4 text-left font-semibold text-gray-300">Use Case</th>
                      <th className="px-4 py-4 text-left font-semibold text-gray-300">Tool</th>
                      <th className="px-4 py-4 text-center font-semibold text-gray-300">Uses</th>
                      <th className="px-4 py-4 text-center font-semibold text-gray-300">Avg Rating</th>
                      <th className="px-4 py-4 text-center font-semibold text-gray-300">Success</th>
                      <th className="px-4 py-4 text-center font-semibold text-gray-300">Failed</th>
                      <th className="px-4 py-4 text-center font-semibold text-gray-300">Notes</th>
                      <th className="px-4 py-4 text-left font-semibold text-gray-300">Last Used</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTemplates.map((tpl) => {
                      const isUnderperforming = tpl.total_uses >= 5 && (
                        (tpl.avg_rating !== null && tpl.avg_rating < 3.5) || 
                        tpl.worked_well_ratio < 0.6
                      );
                      
                      return (
                        <tr 
                          key={tpl.template_id} 
                          className={`border-b border-gray-800/50 hover:bg-white/5 transition-colors ${
                            isUnderperforming ? 'bg-red-900/10' : ''
                          }`}
                        >
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-medium text-white">{tpl.name}</span>
                              {isUnderperforming && (
                                <div className="flex gap-1">
                                  <Button 
                                    size="sm" 
                                    variant="ghost" 
                                    onClick={() => setRefactorTemplateId(tpl.template_id)}
                                    className="h-7 px-2 text-xs text-orange-400 hover:text-orange-300 hover:bg-orange-500/10"
                                  >
                                    <Wrench className="w-3 h-3 mr-1" />
                                    Refactor
                                  </Button>
                                  <Link to={createPageUrl('TemplateImprovement') + `?templateId=${tpl.template_id}`}>
                                    <Button size="sm" variant="ghost" className="h-7 px-2 text-xs text-gray-400 hover:text-gray-300">
                                      Details
                                    </Button>
                                  </Link>
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-4 text-gray-400">{tpl.use_case || '—'}</td>
                          <td className="px-4 py-4">
                            <span className="px-2 py-1 bg-blue-600/20 text-blue-400 rounded text-xs">
                              {tpl.target_tool || '—'}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-xs font-semibold">
                              {tpl.total_uses}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            {tpl.avg_rating !== null ? (
                              <span className="flex items-center justify-center gap-1">
                                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                <span className="text-white">{tpl.avg_rating.toFixed(1)}</span>
                                <span className="text-xs text-gray-500">({tpl.rated_count})</span>
                              </span>
                            ) : (
                              <span className="text-gray-600">—</span>
                            )}
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className="flex items-center justify-center gap-1">
                              <CheckCircle className="w-4 h-4 text-green-400" />
                              <span className={tpl.worked_well_ratio >= 0.6 ? 'text-green-400' : 'text-yellow-400'}>
                                {(tpl.worked_well_ratio * 100).toFixed(0)}%
                              </span>
                            </span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className="flex items-center justify-center gap-1">
                              <XCircle className="w-4 h-4 text-red-400" />
                              <span className={tpl.worked_poorly_ratio > 0.3 ? 'text-red-400' : 'text-gray-400'}>
                                {(tpl.worked_poorly_ratio * 100).toFixed(0)}%
                              </span>
                            </span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            {tpl.notes_count > 0 ? (
                              <span className="flex items-center justify-center gap-1 text-purple-400">
                                <FileText className="w-4 h-4" />
                                {tpl.notes_count}
                              </span>
                            ) : (
                              <span className="text-gray-600">—</span>
                            )}
                          </td>
                          <td className="px-4 py-4 text-gray-400 text-xs">
                            {tpl.last_used_at ? new Date(tpl.last_used_at).toLocaleDateString() : '—'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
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