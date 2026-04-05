import React from "react";
import { Button } from "@/components/ui/button";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function MvpStageFunnel({ workspaceId, stageFilter = "all", onStageClick }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['mvp-stage-funnel', workspaceId],
    queryFn: async () => {
      const response = await base44.functions.invoke('getMvpStageFunnel', {
        workspace_id: workspaceId
      });
      return response.data;
    },
    enabled: !!workspaceId,
  });

  if (isLoading) {
    return (
      <Card className="bg-gray-800/50 border-gray-700">
        <CardContent className="p-6">
          <p className="text-sm text-gray-400">Loading pipeline...</p>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="bg-gray-800/50 border-gray-700">
        <CardContent className="p-6">
          <p className="text-sm text-red-400">Failed to load funnel</p>
        </CardContent>
      </Card>
    );
  }

  if (!data) return null;

  const maxCount = Math.max(...data.stages.map(s => s.count), 1);

  function handleStageClick(stage) {
    if (!onStageClick) return;
    // Toggle behavior: clicking same stage clears filter
    if (stageFilter === stage) {
      onStageClick("all");
    } else {
      onStageClick(stage);
    }
  }

  return (
    <Card className="bg-gray-800/50 border-gray-700">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <TrendingUp className="w-5 h-5 text-blue-400" />
              MVP Pipeline
            </CardTitle>
            <p className="text-sm text-gray-400 mt-1">
              {data.total} MVPs across all stages
              {stageFilter !== "all" && " (filtered)"}
            </p>
          </div>
          {stageFilter !== "all" && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onStageClick && onStageClick("all")}
              className="text-xs text-gray-400 hover:text-white"
            >
              Clear filter
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {data.stages
            .slice()
            .sort((a, b) => a.order - b.order)
            .map((stage) => {
              const widthPct = stage.count === 0 ? 0 : Math.max(8, (stage.count / maxCount) * 100);
              const isActive = stageFilter === stage.stage;

              // Stage-specific colors for the bar
              const barColors = {
                idea: isActive ? 'bg-gray-600' : 'bg-gray-500',
                mapped: isActive ? 'bg-blue-600' : 'bg-blue-500',
                tasks_generated: isActive ? 'bg-cyan-600' : 'bg-cyan-500',
                in_progress: isActive ? 'bg-purple-600' : 'bg-purple-500',
                launched: isActive ? 'bg-green-600' : 'bg-green-500',
                archived: isActive ? 'bg-gray-700' : 'bg-gray-600'
              };

              return (
                <button
                  key={stage.stage}
                  type="button"
                  onClick={() => handleStageClick(stage.stage)}
                  className="w-full flex items-center gap-3 group hover:bg-gray-700/20 rounded-lg p-1 transition-colors"
                  disabled={!onStageClick}
                >
                  <div className={`w-32 text-sm font-medium text-left ${isActive ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
                    {stage.label}
                  </div>
                  <div className="flex-1 bg-gray-900/50 rounded-full h-6 overflow-hidden">
                    <div
                      className={`h-full ${barColors[stage.stage] || 'bg-gray-500'} transition-all duration-300 flex items-center justify-end px-2 ${isActive ? 'ring-2 ring-white/20' : ''}`}
                      style={{ width: `${widthPct}%` }}
                    >
                      {stage.count > 0 && (
                        <span className="text-xs font-semibold text-white">
                          {stage.count}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className={`w-12 text-right text-sm font-bold ${isActive ? 'text-white' : 'text-gray-300'}`}>
                    {stage.count}
                  </div>
                </button>
              );
            })}
        </div>
      </CardContent>
    </Card>
  );
}