import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useSearchParams } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Map, CheckSquare, Sparkles, ArrowLeft, BarChart3, Bug, ArrowRight, RefreshCw, Calendar, Target, Layers, Clock, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TaskGenerationPreviewModal } from "@/components/TaskGenerationPreviewModal";
import { CodeReviewTab } from "@/components/CodeReviewTab";
import { ProjectNotesPanel } from "@/components/ProjectNotesPanel";
import { ProjectChangeLogPanel } from "@/components/ProjectChangeLogPanel";
import { AIInsightsPanel } from "@/components/AIInsightsPanel";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import NoIndex from "@/components/seo/NoIndex";
import BuilderCopilotLauncher from "@/components/agents/launchers/BuilderCopilotLauncher";

export default function ProjectOverview() {
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get('id');
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');
  const [refreshing, setRefreshing] = useState(false);

  const queryClient = useQueryClient();

  const stageConfig = {
    idea: { label: 'Idea', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30', gradient: 'from-amber-500 to-orange-500', icon: '💡' },
    mapped: { label: 'Mapped', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30', gradient: 'from-blue-500 to-cyan-500', icon: '🗺️' },
    tasks_generated: { label: 'Tasks Ready', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30', gradient: 'from-cyan-500 to-teal-500', icon: '📋' },
    in_progress: { label: 'In Progress', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30', gradient: 'from-purple-500 to-pink-500', icon: '🚀' },
    launched: { label: 'Launched', color: 'bg-green-500/20 text-green-400 border-green-500/30', gradient: 'from-green-500 to-emerald-500', icon: '🎉' },
    archived: { label: 'Archived', color: 'bg-gray-600/20 text-gray-400 border-gray-600/30', gradient: 'from-gray-500 to-gray-600', icon: '📦' },
  };

  const { data: project, isLoading: projectLoading } = useQuery({
    queryKey: ['project', projectId],
    queryFn: () => base44.entities.Project.filter({ id: projectId }).then(res => res[0]),
    enabled: !!projectId,
  });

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
    total: mvpItems.length,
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

  const progress = taskStats.total > 0 
    ? Math.round((taskStats.done / taskStats.total) * 100) 
    : 0;

  const handleTasksCreated = () => {
    queryClient.invalidateQueries(['tasks']);
    queryClient.invalidateQueries(['mvp-items']);
    queryClient.invalidateQueries(['mvp-project-overview']);
    queryClient.invalidateQueries(['project']);
  };

  const handleRefreshStage = async () => {
    setRefreshing(true);
    try {
      await base44.functions.invoke('refreshMvpStage', { project_id: projectId });
      queryClient.invalidateQueries(['project']);
      toast.success('Stage refreshed');
    } catch (error) {
      toast.error('Failed to refresh stage');
    } finally {
      setRefreshing(false);
    }
  };

  if (projectLoading || !project) {
    return (
      <div className="min-h-screen bg-[#0a0e17] text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading project...</p>
        </div>
      </div>
    );
  }

  const stage = stageConfig[project.stage] || stageConfig.idea;
  const canGenerateTasks = mvpItems.length > 0;

  const quickActions = [
    {
      title: "MVP Map",
      description: "Plan features & flows",
      icon: Map,
      color: "blue",
      gradient: "from-blue-500 to-cyan-500",
      link: createPageUrl('MVPMap') + `?projectId=${projectId}`,
      stat: mvpStats.total,
      statLabel: "items"
    },
    {
      title: "Task Board",
      description: "Manage your tasks",
      icon: CheckSquare,
      color: "green",
      gradient: "from-green-500 to-emerald-500",
      link: createPageUrl('TaskBoard') + `?projectId=${projectId}`,
      stat: taskStats.total,
      statLabel: "tasks"
    },
    {
      title: "Prompt Studio",
      description: "Generate dev prompts",
      icon: Sparkles,
      color: "purple",
      gradient: "from-purple-500 to-pink-500",
      link: createPageUrl('PromptStudio') + `?projectId=${projectId}`,
      stat: null,
      statLabel: null
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <NoIndex />
      {/* Hero Header */}
      <div className="relative overflow-hidden border-b border-gray-800/50">
        <div className="absolute inset-0">
          <div className={`absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br ${stage.gradient} opacity-10 rounded-full blur-3xl`} />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-8">
          {/* Back Button */}
          <Link to={createPageUrl('MVPVault')}>
            <Button variant="ghost" className="mb-6 text-gray-400 hover:text-white hover:bg-white/5 -ml-2">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to MVP Vault
            </Button>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
              {/* Left: Project Info */}
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4 flex-wrap">
                  <h1 className="text-3xl md:text-4xl font-bold text-white">{project.name}</h1>
                  <span className={`inline-flex items-center gap-1.5 text-sm px-3 py-1 rounded-full border ${stage.color}`}>
                    <span>{stage.icon}</span>
                    <span>{stage.label}</span>
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleRefreshStage}
                    disabled={refreshing}
                    className="h-8 px-3 text-gray-400 hover:text-white hover:bg-white/5"
                  >
                    <RefreshCw className={`w-4 h-4 mr-1.5 ${refreshing ? 'animate-spin' : ''}`} />
                    Refresh
                  </Button>
                </div>
                
                <p className="text-gray-400 text-lg mb-4 max-w-2xl">
                  {project.description || 'No description yet. Add one to help remember what this MVP is about.'}
                </p>

                {project.created_date && (
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      Created {new Date(project.created_date).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>

              {/* Right: Stats & Actions */}
              <div className="flex flex-col gap-4 lg:items-end">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 bg-[#161b22] border border-gray-800 rounded-xl text-center min-w-[100px]">
                    <div className="text-2xl font-bold text-blue-400">{mvpStats.total}</div>
                    <div className="text-xs text-gray-500">Map Items</div>
                  </div>
                  <div className="p-4 bg-[#161b22] border border-gray-800 rounded-xl text-center min-w-[100px]">
                    <div className="text-2xl font-bold text-green-400">{taskStats.total}</div>
                    <div className="text-xs text-gray-500">Tasks</div>
                  </div>
                </div>

                {/* Progress Bar */}
                {taskStats.total > 0 && (
                  <div className="w-full lg:w-[216px]">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-gray-500">Progress</span>
                      <span className="text-gray-400">{progress}%</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${stage.gradient} transition-all duration-500`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Generate Tasks Button */}
                <Button 
                  onClick={() => setShowPreviewModal(true)}
                  disabled={!canGenerateTasks}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-5 rounded-xl shadow-lg shadow-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate Tasks
                </Button>
                {!canGenerateTasks && (
                  <p className="text-xs text-gray-500 text-right">
                    Add map items first
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <TaskGenerationPreviewModal
        projectId={projectId}
        isOpen={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        onTasksCreated={handleTasksCreated}
      />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="mb-8">
          <div className="flex gap-1 p-1 bg-[#161b22] rounded-xl w-fit border border-gray-800">
            <button
              onClick={() => setActiveSection('overview')}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeSection === 'overview'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveSection('code-review')}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                activeSection === 'code-review'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Bug className="w-4 h-4" />
              Code Review
            </button>
            <button
              onClick={() => setActiveSection('notes')}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                activeSection === 'notes'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <FileText className="w-4 h-4" />
              Notes & Log
            </button>
          </div>
        </div>

        {activeSection === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {quickActions.map((action, idx) => (
                <Link key={action.title} to={action.link}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="group bg-[#161b22] border-gray-800 hover:border-gray-700 transition-all duration-300 cursor-pointer overflow-hidden h-full">
                      <div className={`h-1 bg-gradient-to-r ${action.gradient}`} />
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-xl bg-gradient-to-br ${action.gradient}`}>
                              <action.icon className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <div className="font-semibold text-white text-lg">{action.title}</div>
                              <div className="text-sm text-gray-500">{action.description}</div>
                            </div>
                          </div>
                          <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-gray-400 group-hover:translate-x-1 transition-all" />
                        </div>
                        {action.stat !== null && (
                          <div className="mt-4 pt-4 border-t border-gray-800">
                            <span className="text-2xl font-bold text-white">{action.stat}</span>
                            <span className="text-sm text-gray-500 ml-2">{action.statLabel}</span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                </Link>
              ))}
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* MVP Map Stats */}
              <Card className="bg-[#161b22] border-gray-800">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <Map className="w-5 h-5 text-blue-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">MVP Map Overview</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-[#0d1117] rounded-xl border border-gray-800">
                        <div className="flex items-center gap-2 mb-2">
                          <Layers className="w-4 h-4 text-blue-400" />
                          <span className="text-sm text-gray-500">Features</span>
                        </div>
                        <div className="text-3xl font-bold text-white">{mvpStats.features}</div>
                      </div>
                      <div className="p-4 bg-[#0d1117] rounded-xl border border-gray-800">
                        <div className="flex items-center gap-2 mb-2">
                          <Target className="w-4 h-4 text-cyan-400" />
                          <span className="text-sm text-gray-500">User Flows</span>
                        </div>
                        <div className="text-3xl font-bold text-white">{mvpStats.userFlows}</div>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-[#0d1117] rounded-xl border border-gray-800">
                      <div className="text-sm text-gray-500 mb-3">Priority Breakdown</div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full" />
                          <span className="text-gray-400">Must Have</span>
                        </div>
                        <span className="text-lg font-semibold text-white">{mvpStats.mustHave}</span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                          <span className="text-gray-400">Should Have</span>
                        </div>
                        <span className="text-lg font-semibold text-white">{mvpStats.shouldHave}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Task Progress Stats */}
              <Card className="bg-[#161b22] border-gray-800">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-green-500/20 rounded-lg">
                      <BarChart3 className="w-5 h-5 text-green-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">Task Progress</h3>
                  </div>

                  <div className="space-y-4">
                    {/* Progress Ring */}
                    <div className="flex items-center gap-6">
                      <div className="relative w-24 h-24">
                        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            stroke="#1f2937"
                            strokeWidth="8"
                            fill="none"
                          />
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            stroke="url(#progressGradient)"
                            strokeWidth="8"
                            fill="none"
                            strokeDasharray={`${progress * 2.51} 251`}
                            strokeLinecap="round"
                          />
                          <defs>
                            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#a855f7" />
                              <stop offset="100%" stopColor="#ec4899" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-2xl font-bold text-white">{progress}%</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-white">{taskStats.total}</div>
                        <div className="text-gray-500">Total Tasks</div>
                      </div>
                    </div>

                    {/* Status Breakdown */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-[#0d1117] rounded-xl border border-gray-800 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-gray-500 rounded-full" />
                          <span className="text-sm text-gray-400">To Do</span>
                        </div>
                        <span className="font-semibold text-white">{taskStats.todo}</span>
                      </div>
                      <div className="p-3 bg-[#0d1117] rounded-xl border border-gray-800 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full" />
                          <span className="text-sm text-gray-400">Active</span>
                        </div>
                        <span className="font-semibold text-blue-400">{taskStats.inProgress}</span>
                      </div>
                      <div className="p-3 bg-[#0d1117] rounded-xl border border-gray-800 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span className="text-sm text-gray-400">Done</span>
                        </div>
                        <span className="font-semibold text-green-400">{taskStats.done}</span>
                      </div>
                      <div className="p-3 bg-[#0d1117] rounded-xl border border-gray-800 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full" />
                          <span className="text-sm text-gray-400">Blocked</span>
                        </div>
                        <span className="font-semibold text-red-400">{taskStats.blocked}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* AI Insights Section */}
            <AIInsightsPanel project={project} mvpItems={mvpItems} tasks={tasks} />
          </motion.div>
        )}

        {activeSection === 'code-review' && projectId && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <CodeReviewTab projectId={projectId} workspaceId={project?.workspace_id} />
          </motion.div>
        )}

        {activeSection === 'notes' && project && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-[#161b22] border-gray-800">
                <CardContent className="p-6">
                  <ProjectNotesPanel project={project} />
                </CardContent>
              </Card>
              <Card className="bg-[#161b22] border-gray-800">
                <CardContent className="p-6">
                  <ProjectChangeLogPanel projectId={projectId} />
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}
        </div>
        <BuilderCopilotLauncher />
        </div>
        );
        }