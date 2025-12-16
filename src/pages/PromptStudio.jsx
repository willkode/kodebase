import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams, Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft, Sparkles, Copy, Check, FileCode, Layers, Zap, Search, Clock, Circle, CheckSquare, AlertTriangle, ChevronRight, History, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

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

export default function PromptStudio() {
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get('projectId');
  const preselectedTaskId = searchParams.get('taskId');
  
  const [selectedTaskId, setSelectedTaskId] = useState(preselectedTaskId || '');
  const [selectedTemplateId, setSelectedTemplateId] = useState('');
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [taskSearch, setTaskSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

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

  const { data: templates = [] } = useQuery({
    queryKey: ['templates', user?.workspace_id],
    queryFn: () => base44.entities.PromptTemplate.filter({ workspace_id: user.workspace_id }),
    enabled: !!user?.workspace_id,
  });

  const selectedTask = tasks.find(t => t.id === selectedTaskId);
  const selectedTemplate = templates.find(t => t.id === selectedTemplateId);

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(taskSearch.toLowerCase());
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleGeneratePrompt = async () => {
    if (!selectedTaskId || !selectedTemplateId) {
      toast.error('Please select both a task and a template');
      return;
    }

    setGenerating(true);
    try {
      const response = await base44.functions.invoke('generatePrompt', {
        task_id: selectedTaskId,
        prompt_template_id: selectedTemplateId
      });
      setGeneratedPrompt(response.data.prompt_text);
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
                <div className="flex items-center gap-3 px-4 py-2.5 bg-[#161b22] border border-gray-800 rounded-xl">
                  <div className="text-sm text-gray-400">Templates</div>
                  <div className="text-lg font-bold text-purple-400">{templates.length}</div>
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
                  <div className="p-2 space-y-1">
                    {filteredTasks.map((task, idx) => {
                      const status = statusConfig[task.status] || statusConfig.todo;
                      const StatusIcon = status.icon;
                      const isSelected = selectedTaskId === task.id;
                      
                      return (
                        <motion.button
                          key={task.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.03 }}
                          onClick={() => setSelectedTaskId(task.id)}
                          className={`w-full p-3 rounded-xl text-left transition-all group ${
                            isSelected
                              ? 'bg-purple-500/20 border border-purple-500/50'
                              : 'bg-[#0d1117] border border-transparent hover:border-gray-700'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`p-1.5 rounded-lg ${status.bg} mt-0.5`}>
                              <StatusIcon className={`w-3 h-3 ${status.color}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-sm text-white line-clamp-2 leading-snug">
                                {task.title}
                              </div>
                              <div className="flex items-center gap-2 mt-2">
                                {task.category && categoryConfig[task.category] && (
                                  <span className={`text-xs px-1.5 py-0.5 rounded ${categoryConfig[task.category].bg} ${categoryConfig[task.category].color}`}>
                                    {categoryConfig[task.category].label}
                                  </span>
                                )}
                              </div>
                            </div>
                            <ChevronRight className={`w-4 h-4 text-gray-600 group-hover:text-gray-400 transition-colors ${isSelected ? 'text-purple-400' : ''}`} />
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Prompt Generator */}
          <div className="lg:col-span-8 space-y-6">
            {/* Selected Task Info */}
            <AnimatePresence mode="wait">
              {selectedTask && (
                <motion.div
                  key={selectedTask.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-[#161b22] border border-gray-800 rounded-2xl p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="text-xs font-medium text-purple-400 mb-1">Selected Task</div>
                      <h3 className="text-lg font-semibold text-white">{selectedTask.title}</h3>
                      {selectedTask.description && (
                        <p className="text-sm text-gray-400 mt-2 line-clamp-2">{selectedTask.description}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {selectedTask.category && categoryConfig[selectedTask.category] && (
                        <span className={`text-xs px-2 py-1 rounded-lg ${categoryConfig[selectedTask.category].bg} ${categoryConfig[selectedTask.category].color}`}>
                          {categoryConfig[selectedTask.category].label}
                        </span>
                      )}
                      {selectedTask.complexity && (
                        <span className="text-xs px-2 py-1 rounded-lg bg-gray-700 text-gray-300">
                          {selectedTask.complexity.toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Template Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden"
            >
              <div className="p-4 border-b border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-purple-400" />
                  <h2 className="font-semibold text-white">Choose Template</h2>
                </div>
                <Link to={createPageUrl('Settings')}>
                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                    <Settings className="w-4 h-4 mr-1" />
                    Manage
                  </Button>
                </Link>
              </div>
              <div className="p-5">
                {templates.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="p-3 bg-purple-500/20 rounded-xl w-fit mx-auto mb-3">
                      <FileCode className="w-8 h-8 text-purple-400" />
                    </div>
                    <p className="text-sm text-gray-300">No templates yet</p>
                    <p className="text-xs text-gray-500 mt-1">Create templates in Settings to get started</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {templates.map((template) => {
                      const isSelected = selectedTemplateId === template.id;
                      return (
                        <button
                          key={template.id}
                          onClick={() => setSelectedTemplateId(template.id)}
                          className={`p-4 rounded-xl text-left transition-all border ${
                            isSelected
                              ? 'bg-purple-500/20 border-purple-500/50'
                              : 'bg-[#0d1117] border-gray-700 hover:border-gray-600'
                          }`}
                        >
                          <div className="font-medium text-white text-sm">{template.name}</div>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs px-2 py-0.5 rounded bg-gray-700 text-gray-300">
                              {template.target_tool}
                            </span>
                            {template.use_case && (
                              <span className="text-xs text-gray-500">{template.use_case}</span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>

            {/* Generate Button */}
            <Button
              onClick={handleGeneratePrompt}
              disabled={!selectedTaskId || !selectedTemplateId || generating}
              className="w-full h-14 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium rounded-xl text-base shadow-lg shadow-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              {generating ? 'Generating...' : 'Generate Prompt'}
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
                      {selectedTemplate && (
                        <span className="text-xs text-gray-500 ml-2">using {selectedTemplate.name}</span>
                      )}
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