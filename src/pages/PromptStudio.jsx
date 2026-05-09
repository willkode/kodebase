import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams, Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft, Sparkles, Copy, Check, FileCode, Layers, Search, Clock, Circle, CheckSquare, AlertTriangle, ChevronRight, ChevronDown, Rocket, Wrench, Puzzle, Plug, Star, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import NoIndex from "@/components/seo/NoIndex";

const statusConfig = {
  todo: { label: 'To Do', icon: Circle, color: 'text-gray-400', bg: 'bg-gray-500/20', border: 'border-gray-500/30' },
  in_progress: { label: 'In Progress', icon: Clock, color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30' },
  blocked: { label: 'Blocked', icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30' },
  done: { label: 'Done', icon: CheckSquare, color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' },
};

const categoryConfig = {
  spec: { label: 'Spec', color: 'text-purple-400', bg: 'bg-purple-500/20' },
  ui: { label: 'UI', color: 'text-pink-400', bg: 'bg-pink-500/20' },
  logic: { label: 'Logic', color: 'text-blue-400', bg: 'bg-blue-500/20' },
  data: { label: 'Data', color: 'text-cyan-400', bg: 'bg-cyan-500/20' },
  integration: { label: 'Integration', color: 'text-orange-400', bg: 'bg-orange-500/20' },
  copy: { label: 'Copy', color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
  qa: { label: 'QA', color: 'text-green-400', bg: 'bg-green-500/20' },
};

const phaseConfig = {
  setup: { label: 'Setup', icon: Wrench, color: 'text-gray-400', bg: 'bg-gray-500/20', gradient: 'from-gray-500 to-gray-600', order: 1 },
  core: { label: 'Core', icon: Puzzle, color: 'text-blue-400', bg: 'bg-blue-500/20', gradient: 'from-blue-500 to-cyan-500', order: 2 },
  features: { label: 'Features', icon: Star, color: 'text-purple-400', bg: 'bg-purple-500/20', gradient: 'from-purple-500 to-pink-500', order: 3 },
  integrations: { label: 'Integrations', icon: Plug, color: 'text-orange-400', bg: 'bg-orange-500/20', gradient: 'from-orange-500 to-amber-500', order: 4 },
  polish: { label: 'Polish', icon: Sparkles, color: 'text-pink-400', bg: 'bg-pink-500/20', gradient: 'from-pink-500 to-rose-500', order: 5 },
  launch: { label: 'Launch', icon: Rocket, color: 'text-green-400', bg: 'bg-green-500/20', gradient: 'from-green-500 to-emerald-500', order: 6 },
};

export default function PromptStudio() {
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get('projectId');
  const preselectedTaskId = searchParams.get('taskId');
  
  const [selectedTaskIds, setSelectedTaskIds] = useState(preselectedTaskId ? [preselectedTaskId] : []);
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [taskSearch, setTaskSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandedPhases, setExpandedPhases] = useState(['setup', 'core', 'features', 'integrations', 'polish', 'launch']);

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
  });

  const { data: project } = useQuery({
    queryKey: ['project', projectId],
    queryFn: () => base44.entities.Project.filter({ id: projectId }).then(res => res[0]),
    enabled: !!projectId,
  });

  const { data: tasks = [] } = useQuery({
    queryKey: ['tasks', projectId],
    queryFn: () => base44.entities.Task.filter({ project_id: projectId }),
    enabled: !!projectId,
  });

  const selectedTasks = tasks.filter(t => selectedTaskIds.includes(t.id));

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(taskSearch.toLowerCase());
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Group tasks by phase
  const tasksByPhase = Object.keys(phaseConfig).reduce((acc, phase) => {
    acc[phase] = filteredTasks.filter(t => (t.phase || 'core') === phase);
    return acc;
  }, {});

  const toggleTaskSelection = (taskId) => {
    setSelectedTaskIds(prev => 
      prev.includes(taskId) 
        ? prev.filter(id => id !== taskId)
        : [...prev, taskId]
    );
  };

  const togglePhaseSelection = (phase) => {
    const phaseTasks = tasksByPhase[phase] || [];
    const phaseTaskIds = phaseTasks.map(t => t.id);
    const allSelected = phaseTaskIds.every(id => selectedTaskIds.includes(id));
    
    if (allSelected) {
      setSelectedTaskIds(prev => prev.filter(id => !phaseTaskIds.includes(id)));
    } else {
      setSelectedTaskIds(prev => [...new Set([...prev, ...phaseTaskIds])]);
    }
  };

  const togglePhaseExpand = (phase) => {
    setExpandedPhases(prev => 
      prev.includes(phase) 
        ? prev.filter(p => p !== phase)
        : [...prev, phase]
    );
  };

  const handleGeneratePrompt = async () => {
    if (selectedTaskIds.length === 0) {
      toast.error('Please select at least one task');
      return;
    }

    setGenerating(true);
    try {
      const response = await base44.functions.invoke('createDevPromptForTasks', {
        task_ids: selectedTaskIds
      });
      setGeneratedPrompt(response.data.prompt.prompt_body);
      toast.success('Prompt generated!');
    } catch (error) {
      toast.error('Failed to generate prompt');
    } finally {
      setGenerating(false);
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  // Stats
  const taskStats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    inProgress: tasks.filter(t => t.status === 'in_progress').length,
    done: tasks.filter(t => t.status === 'done').length,
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <NoIndex />
      {/* Hero Header */}
      <div className="relative overflow-hidden border-b border-gray-800/50">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-8">
          <Link to={createPageUrl('ProjectOverview') + `?id=${projectId}`}>
            <Button variant="ghost" className="mb-6 text-gray-400 hover:text-white hover:bg-white/5 -ml-2">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Project
            </Button>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              {/* Left: Title */}
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">Prompt Studio</h1>
                  <p className="text-gray-400">{project?.name}</p>
                </div>
              </div>

              {/* Right: Stats */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-3 px-4 py-2.5 bg-[#161b22] border border-gray-800 rounded-xl">
                  <div className="text-sm text-gray-400">Tasks</div>
                  <div className="text-lg font-bold text-white">{taskStats.total}</div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex items-center gap-6 mt-6">
              {Object.entries(statusConfig).map(([key, config]) => {
                const count = tasks.filter(t => t.status === key).length;
                const Icon = config.icon;
                return (
                  <button
                    key={key}
                    onClick={() => setStatusFilter(statusFilter === key ? 'all' : key)}
                    className={`flex items-center gap-1.5 text-sm transition-all ${
                      statusFilter === key ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${config.color}`} />
                    <span className="text-gray-400">{count}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Task Selector */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden sticky top-6"
            >
              <div className="p-4 border-b border-gray-800">
                <div className="flex items-center gap-2 mb-3">
                  <Layers className="w-5 h-5 text-blue-400" />
                  <h2 className="font-semibold text-white">Select Task</h2>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <Input
                    placeholder="Search tasks..."
                    value={taskSearch}
                    onChange={(e) => setTaskSearch(e.target.value)}
                    className="pl-10 bg-[#0d1117] border-gray-700 h-10 rounded-xl text-white placeholder-gray-500"
                  />
                </div>
              </div>
              
              <div className="max-h-[500px] overflow-y-auto">
                {filteredTasks.length === 0 ? (
                  <div className="text-center py-12 px-4">
                    <div className="p-3 bg-gray-800/50 rounded-xl w-fit mx-auto mb-3">
                      <FileCode className="w-8 h-8 text-gray-500" />
                    </div>
                    <p className="text-sm text-gray-400">No tasks found</p>
                    <p className="text-xs text-gray-500 mt-1">Create tasks in your MVP Map</p>
                  </div>
                ) : (
                  <div className="p-2 space-y-2">
                    {Object.entries(phaseConfig).map(([phaseKey, phaseInfo]) => {
                      const phaseTasks = tasksByPhase[phaseKey] || [];
                      if (phaseTasks.length === 0) return null;
                      
                      const PhaseIcon = phaseInfo.icon;
                      const isExpanded = expandedPhases.includes(phaseKey);
                      const phaseTaskIds = phaseTasks.map(t => t.id);
                      const selectedCount = phaseTaskIds.filter(id => selectedTaskIds.includes(id)).length;
                      const allSelected = selectedCount === phaseTasks.length;
                      const someSelected = selectedCount > 0 && selectedCount < phaseTasks.length;

                      return (
                        <div key={phaseKey} className="rounded-xl overflow-hidden border border-gray-800">
                          {/* Phase Header */}
                          <div className={`flex items-center gap-2 p-3 bg-gradient-to-r ${phaseInfo.gradient} bg-opacity-10`} style={{background: `linear-gradient(to right, rgba(0,0,0,0.3), rgba(0,0,0,0.1))`}}>
                            <Checkbox
                              checked={allSelected}
                              className={`border-gray-500 data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600 ${someSelected ? 'opacity-70' : ''}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                togglePhaseSelection(phaseKey);
                              }}
                            />
                            <button
                              onClick={() => togglePhaseExpand(phaseKey)}
                              className="flex-1 flex items-center gap-2"
                            >
                              <div className={`p-1.5 rounded-lg ${phaseInfo.bg}`}>
                                <PhaseIcon className={`w-3.5 h-3.5 ${phaseInfo.color}`} />
                              </div>
                              <span className={`font-medium text-sm ${phaseInfo.color}`}>{phaseInfo.label}</span>
                              <span className="text-xs text-gray-500">({phaseTasks.length})</span>
                              {selectedCount > 0 && (
                                <span className="text-xs px-1.5 py-0.5 rounded bg-purple-500/30 text-purple-300">
                                  {selectedCount} selected
                                </span>
                              )}
                              <ChevronDown className={`w-4 h-4 text-gray-500 ml-auto transition-transform ${isExpanded ? '' : '-rotate-90'}`} />
                            </button>
                          </div>

                          {/* Phase Tasks */}
                          {isExpanded && (
                            <div className="bg-[#0d1117] p-2 space-y-1">
                              {phaseTasks.map((task) => {
                                const status = statusConfig[task.status] || statusConfig.todo;
                                const StatusIcon = status.icon;
                                const isSelected = selectedTaskIds.includes(task.id);
                                
                                return (
                                  <button
                                    key={task.id}
                                    onClick={() => toggleTaskSelection(task.id)}
                                    className={`w-full p-3 rounded-lg text-left transition-all group ${
                                      isSelected
                                        ? 'bg-purple-500/20 border border-purple-500/50'
                                        : 'bg-[#161b22] border border-transparent hover:border-gray-700'
                                    }`}
                                  >
                                    <div className="flex items-start gap-3">
                                      <Checkbox
                                        checked={isSelected}
                                        className="mt-0.5 border-gray-500 data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
                                        onClick={(e) => e.stopPropagation()}
                                      />
                                      <div className={`p-1 rounded ${status.bg}`}>
                                        <StatusIcon className={`w-3 h-3 ${status.color}`} />
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <div className="font-medium text-sm text-white line-clamp-2 leading-snug">
                                          {task.title}
                                        </div>
                                        <div className="flex items-center gap-2 mt-1.5">
                                          {task.category && categoryConfig[task.category] && (
                                            <span className={`text-xs px-1.5 py-0.5 rounded ${categoryConfig[task.category].bg} ${categoryConfig[task.category].color}`}>
                                              {categoryConfig[task.category].label}
                                            </span>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Prompt Generator */}
          <div className="lg:col-span-8 space-y-6">
            {/* Selected Tasks Info */}
            <AnimatePresence mode="wait">
              {selectedTasks.length > 0 && (
                <motion.div
                  key={selectedTaskIds.join('-')}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-[#161b22] border border-gray-800 rounded-2xl p-5"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <div className="text-xs font-medium text-purple-400 mb-1">
                        {selectedTasks.length} Task{selectedTasks.length > 1 ? 's' : ''} Selected
                      </div>
                      <p className="text-sm text-gray-400">
                        Generate a combined prompt for all selected tasks
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedTaskIds([])}
                      className="text-gray-400 hover:text-white"
                    >
                      Clear
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedTasks.map(task => {
                      const phase = phaseConfig[task.phase || 'core'];
                      return (
                        <div 
                          key={task.id}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${phase.bg} border border-gray-700`}
                        >
                          <span className={`text-xs ${phase.color}`}>{phase.label}</span>
                          <span className="text-xs text-white font-medium truncate max-w-[150px]">{task.title}</span>
                          <button 
                            onClick={() => toggleTaskSelection(task.id)}
                            className="text-gray-400 hover:text-white ml-1"
                          >
                            ×
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Generate Button */}
            <Button
              onClick={handleGeneratePrompt}
              disabled={selectedTaskIds.length === 0 || generating}
              className="w-full h-14 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium rounded-xl text-base shadow-lg shadow-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              {generating ? 'Generating...' : `Generate Prompt${selectedTaskIds.length > 1 ? ` (${selectedTaskIds.length} tasks)` : ''}`}
            </Button>

            {/* Generated Prompt */}
            <AnimatePresence>
              {generatedPrompt && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden"
                >
                  <div className="p-4 border-b border-gray-800 flex items-center justify-between bg-gradient-to-r from-green-500/10 to-emerald-500/10">
                    <div className="flex items-center gap-2">
                      <FileCode className="w-5 h-5 text-green-400" />
                      <h2 className="font-semibold text-white">Generated Prompt</h2>
                    </div>
                    <Button
                      size="sm"
                      onClick={handleCopyPrompt}
                      className={`rounded-lg ${
                        copied 
                          ? 'bg-green-600 hover:bg-green-700' 
                          : 'bg-gray-700 hover:bg-gray-600'
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 mr-1" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 mr-1" />
                          Copy
                        </>
                      )}
                    </Button>
                  </div>
                  <div className="p-4">
                    <Textarea
                      value={generatedPrompt}
                      readOnly
                      className="bg-[#0d1117] border-gray-700 min-h-[400px] font-mono text-sm text-gray-300 rounded-xl resize-none"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}