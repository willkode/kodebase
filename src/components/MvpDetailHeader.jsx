import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { RefreshCw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import toast from "react-hot-toast";

export function MvpDetailHeader({ projectId, onTasksGenerated }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['mvp-project-overview', projectId],
    queryFn: async () => {
      const response = await base44.functions.invoke('getMvpProjectOverview', {
        project_id: projectId
      });
      return response.data;
    },
    enabled: !!projectId,
  });

  const project = data?.project;

  const handleGenerateTasks = async () => {
    setIsGenerating(true);
    try {
      const response = await base44.functions.invoke('generateTasks', {
        project_id: projectId,
        include_should: true,
        include_could: false
      });
      toast.success(`Generated ${response.data.created} tasks!`);
      queryClient.invalidateQueries(['mvp-project-overview']);
      queryClient.invalidateQueries(['tasks']);
      if (onTasksGenerated) onTasksGenerated();
    } catch (error) {
      toast.error('Failed to generate tasks');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRefreshStage = async () => {
    try {
      await base44.functions.invoke('refreshMvpStage', { project_id: projectId });
      queryClient.invalidateQueries(['mvp-project-overview']);
      toast.success('Stage refreshed');
    } catch (error) {
      toast.error('Failed to refresh stage');
    }
  };

  if (isLoading) {
    return (
      <Card className="bg-gray-800/50 border-gray-700 p-6">
        <p className="text-sm text-gray-400">Loading MVP overview...</p>
      </Card>
    );
  }

  if (error || !project) {
    return (
      <Card className="bg-gray-800/50 border-gray-700 p-6">
        <p className="text-sm text-red-400">Failed to load MVP overview</p>
      </Card>
    );
  }

  const { task_counts } = project;
  const canGenerateTasks = project.map_item_count > 0 && !isGenerating;

  const stageConfig = {
    idea: { label: 'Idea', color: 'bg-gray-600/20 text-gray-400 border-gray-500/30' },
    mapped: { label: 'Mapped', color: 'bg-blue-600/20 text-blue-400 border-blue-500/30' },
    tasks_generated: { label: 'Tasks Ready', color: 'bg-cyan-600/20 text-cyan-400 border-cyan-500/30' },
    in_progress: { label: 'In Progress', color: 'bg-purple-600/20 text-purple-400 border-purple-500/30' },
    launched: { label: 'Launched', color: 'bg-green-600/20 text-green-400 border-green-500/30' },
    archived: { label: 'Archived', color: 'bg-gray-700/20 text-gray-500 border-gray-600/30' },
  };

  return (
    <Card className="bg-gray-800/50 border-gray-700">
      <div className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          {/* Left: Name, stage, description, tags */}
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-white">{project.name}</h1>
              <span className={`text-xs px-3 py-1 rounded-full border font-medium ${
                stageConfig[project.stage]?.color || 'bg-gray-700/20 text-gray-400'
              }`}>
                {stageConfig[project.stage]?.label || project.stage}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRefreshStage}
                className="h-7 px-2 text-xs text-gray-400 hover:text-white"
              >
                <RefreshCw className="w-3 h-3 mr-1" />
                Refresh
              </Button>
            </div>
            {project.description && (
              <p className="text-sm text-gray-300 max-w-2xl">
                {project.description}
              </p>
            )}
            {project.tags && project.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 rounded bg-gray-700/50 text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Middle: Stats */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-3">
              <div className="text-xs text-gray-400 mb-1">Map Items</div>
              <div className="text-2xl font-bold text-blue-400">
                {project.map_item_count}
              </div>
            </div>
            <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-3">
              <div className="text-xs text-gray-400 mb-1">Total Tasks</div>
              <div className="text-2xl font-bold text-white">
                {task_counts.total}
              </div>
            </div>
            <div className="col-span-2 bg-gray-900/50 border border-gray-700 rounded-lg p-3">
              <div className="grid grid-cols-4 gap-2 text-xs">
                <div>
                  <div className="text-gray-500">Todo</div>
                  <div className="text-base font-semibold text-gray-300">{task_counts.todo}</div>
                </div>
                <div>
                  <div className="text-gray-500">Active</div>
                  <div className="text-base font-semibold text-blue-400">{task_counts.in_progress}</div>
                </div>
                <div>
                  <div className="text-gray-500">Blocked</div>
                  <div className="text-base font-semibold text-red-400">{task_counts.blocked}</div>
                </div>
                <div>
                  <div className="text-gray-500">Done</div>
                  <div className="text-base font-semibold text-green-400">{task_counts.done}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex flex-col gap-3">
            <Button
              onClick={handleGenerateTasks}
              disabled={!canGenerateTasks}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-700 disabled:to-gray-700"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              {isGenerating ? 'Generating...' : 'Generate Tasks'}
            </Button>
            {!canGenerateTasks && project.map_item_count === 0 && (
              <p className="text-xs text-gray-500 text-center max-w-[200px]">
                Add MVP map items before generating tasks
              </p>
            )}
            {project.last_activity_at && (
              <div className="text-xs text-gray-500 text-center">
                Last activity: {new Date(project.last_activity_at).toLocaleDateString()}
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}