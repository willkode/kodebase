import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useSearchParams } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Map, CheckSquare, Sparkles, ArrowLeft, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import toast from "react-hot-toast";

export default function ProjectOverview() {
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get('id');
  const [generatingTasks, setGeneratingTasks] = useState(false);
  const [includeShould, setIncludeShould] = useState(true);
  const [includeCould, setIncludeCould] = useState(false);

  const queryClient = useQueryClient();

  const { data: project } = useQuery({
    queryKey: ['project', projectId],
    queryFn: () => base44.entities.Project.filter({ id: projectId }).then(res => res[0]),
    enabled: !!projectId,
  });

  const stageConfig = {
    idea: { label: 'Idea', color: 'bg-gray-600/20 text-gray-400 border-gray-500/30' },
    mapped: { label: 'Mapped', color: 'bg-blue-600/20 text-blue-400 border-blue-500/30' },
    tasks_generated: { label: 'Tasks Ready', color: 'bg-cyan-600/20 text-cyan-400 border-cyan-500/30' },
    in_progress: { label: 'In Progress', color: 'bg-purple-600/20 text-purple-400 border-purple-500/30' },
    launched: { label: 'Launched', color: 'bg-green-600/20 text-green-400 border-green-500/30' },
    archived: { label: 'Archived', color: 'bg-gray-700/20 text-gray-500 border-gray-600/30' },
  };

  const { data: mvpItems = [] } = useQuery({
    queryKey: ['mvp-items', projectId],
    queryFn: () => base44.entities.MVPMapItem.filter({ project_id: projectId }),
    enabled: !!projectId,
  });

  const { data: tasks = [] } = useQuery({
    queryKey: ['tasks', projectId],
    queryFn: () => base44.entities.Task.filter({ project_id: projectId }),
    enabled: !!projectId,
  });

  const mvpStats = {
    features: mvpItems.filter(i => i.type === 'feature').length,
    userFlows: mvpItems.filter(i => i.type === 'user_flow').length,
    mustHave: mvpItems.filter(i => i.priority === 'must_have').length,
    shouldHave: mvpItems.filter(i => i.priority === 'should_have').length,
  };

  const taskStats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    inProgress: tasks.filter(t => t.status === 'in_progress').length,
    done: tasks.filter(t => t.status === 'done').length,
    blocked: tasks.filter(t => t.status === 'blocked').length,
  };

  const handleGenerateTasks = async () => {
    setGeneratingTasks(true);
    try {
      const response = await base44.functions.invoke('generateTasks', { 
        project_id: projectId,
        include_should: includeShould,
        include_could: includeCould
      });
      const count = response.data.created || 0;
      toast.success(`Created ${count} new tasks from MVP map`);
      queryClient.invalidateQueries(['tasks']);
    } catch (error) {
      toast.error('Failed to generate tasks');
    } finally {
      setGeneratingTasks(false);
    }
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-400">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link to={createPageUrl('Projects')}>
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Projects
            </Button>
          </Link>
          <h1 className="text-4xl font-bold mb-2">{project.name}</h1>
          <p className="text-gray-400">{project.description || 'No description'}</p>
          <div className="flex gap-2 mt-4">
            {project.stage && (
              <span className={`text-xs px-3 py-1 rounded-full border ${
                stageConfig[project.stage]?.color || 'bg-gray-700 text-gray-400'
              }`}>
                {stageConfig[project.stage]?.label || project.stage}
              </span>
            )}
            <span className="text-xs px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full">
              {project.target_platform}
            </span>
            <span className="text-xs px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full">
              {project.app_type}
            </span>
            <span className="text-xs px-3 py-1 bg-gray-700 rounded-full">
              {project.status}
            </span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Link to={createPageUrl('MVPMap') + `?projectId=${projectId}`}>
            <Card className="bg-gray-800/50 border-gray-700 hover:border-blue-500 transition-all cursor-pointer h-full">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-600/20 rounded-lg">
                    <Map className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <div className="font-semibold">MVP Map</div>
                    <div className="text-xs text-gray-400">Plan your features</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to={createPageUrl('TaskBoard') + `?projectId=${projectId}`}>
            <Card className="bg-gray-800/50 border-gray-700 hover:border-green-500 transition-all cursor-pointer h-full">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-600/20 rounded-lg">
                    <CheckSquare className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <div className="font-semibold">Task Board</div>
                    <div className="text-xs text-gray-400">Manage tasks</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to={createPageUrl('PromptStudio') + `?projectId=${projectId}`}>
            <Card className="bg-gray-800/50 border-gray-700 hover:border-purple-500 transition-all cursor-pointer h-full">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-purple-600/20 rounded-lg">
                    <Sparkles className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <div className="font-semibold">Prompt Studio</div>
                    <div className="text-xs text-gray-400">Generate prompts</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Generate Tasks Section */}
        <Card className="bg-gray-800/50 border-gray-700 mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-1">Generate Tasks from MVP Map</h3>
                <p className="text-sm text-gray-400">Convert your MVP features and flows into actionable tasks</p>
              </div>
              <div className="flex gap-3 items-center">
                <div className="flex gap-3 items-center bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-2">
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeShould}
                      onChange={(e) => setIncludeShould(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-purple-600 focus:ring-purple-500"
                    />
                    <span className="text-gray-300">Should have</span>
                  </label>
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeCould}
                      onChange={(e) => setIncludeCould(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-purple-600 focus:ring-purple-500"
                    />
                    <span className="text-gray-300">Could have</span>
                  </label>
                </div>
                <Button
                  onClick={handleGenerateTasks}
                  disabled={generatingTasks}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  {generatingTasks ? 'Generating...' : 'Generate Tasks'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* MVP Stats */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Map className="w-5 h-5 text-blue-400" />
                MVP Map Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Total Features</span>
                  <span className="text-2xl font-bold">{mvpStats.features}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">User Flows</span>
                  <span className="text-2xl font-bold">{mvpStats.userFlows}</span>
                </div>
                <div className="border-t border-gray-700 pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Must Have</span>
                    <span className="text-sm font-semibold text-red-400">{mvpStats.mustHave}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Should Have</span>
                    <span className="text-sm font-semibold text-yellow-400">{mvpStats.shouldHave}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Task Stats */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-green-400" />
                Task Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Total Tasks</span>
                  <span className="text-2xl font-bold">{taskStats.total}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">To Do</span>
                    <span className="font-semibold">{taskStats.todo}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-blue-400">In Progress</span>
                    <span className="font-semibold text-blue-400">{taskStats.inProgress}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-green-400">Done</span>
                    <span className="font-semibold text-green-400">{taskStats.done}</span>
                  </div>
                  {taskStats.blocked > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-red-400">Blocked</span>
                      <span className="font-semibold text-red-400">{taskStats.blocked}</span>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}