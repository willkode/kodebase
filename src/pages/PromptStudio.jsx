import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams, Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft, Sparkles, Copy, Check, FileCode, Layers, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

export default function PromptStudio() {
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get('projectId');
  const preselectedTaskId = searchParams.get('taskId');
  
  const [selectedTaskId, setSelectedTaskId] = useState(preselectedTaskId || '');
  const [selectedTemplateId, setSelectedTemplateId] = useState('');
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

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

  const statusColors = {
    todo: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
    in_progress: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    done: 'bg-green-500/20 text-green-400 border-green-500/30',
    blocked: 'bg-red-500/20 text-red-400 border-red-500/30'
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link to={createPageUrl('ProjectOverview') + `?id=${projectId}`}>
              <Button variant="ghost" className="mb-4 text-gray-400 hover:text-white hover:bg-white/5">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Project
              </Button>
            </Link>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white">
                  Prompt Studio
                </h1>
                <p className="text-gray-400 mt-1">{project?.name || 'Generate AI-ready prompts for your tasks'}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Task Selector */}
            <div className="lg:col-span-4">
              <div className="bg-[#0d1117] border border-gray-800 rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-gray-800 bg-gradient-to-r from-blue-600/10 to-cyan-600/10">
                  <div className="flex items-center gap-2">
                    <Layers className="w-5 h-5 text-blue-400" />
                    <h2 className="font-semibold text-white">Select Task</h2>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Choose a task to generate a prompt for</p>
                </div>
                <div className="p-4 max-h-[500px] overflow-y-auto space-y-2">
                  {tasks.length === 0 ? (
                    <div className="text-center py-8">
                      <FileCode className="w-10 h-10 text-gray-600 mx-auto mb-3" />
                      <p className="text-sm text-gray-500">No tasks available</p>
                      <p className="text-xs text-gray-600 mt-1">Create tasks in your MVP Map first</p>
                    </div>
                  ) : (
                    tasks.map((task) => (
                      <motion.div
                        key={task.id}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => setSelectedTaskId(task.id)}
                        className={`p-3 rounded-xl cursor-pointer transition-all border ${
                          selectedTaskId === task.id
                            ? 'bg-purple-600/20 border-purple-500/50'
                            : 'bg-[#161b22] border-gray-800 hover:border-gray-700'
                        }`}
                      >
                        <div className="font-medium text-sm text-white mb-2">{task.title}</div>
                        <div className="flex gap-2 flex-wrap">
                          {task.category && (
                            <span className="px-2 py-0.5 bg-gray-800 text-gray-400 rounded text-xs">
                              {task.category}
                            </span>
                          )}
                          <span className={`px-2 py-0.5 rounded text-xs border ${statusColors[task.status] || statusColors.todo}`}>
                            {task.status?.replace('_', ' ')}
                          </span>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Prompt Generator */}
            <div className="lg:col-span-8 space-y-6">
              {/* Template Selection & Generation */}
              <div className="bg-[#0d1117] border border-gray-800 rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-gray-800 bg-gradient-to-r from-purple-600/10 to-pink-600/10">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-purple-400" />
                    <h2 className="font-semibold text-white">Generate Prompt</h2>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  {selectedTask && (
                    <div className="p-4 bg-blue-600/10 border border-blue-500/30 rounded-xl">
                      <div className="text-xs font-medium text-blue-400 mb-1">Selected Task</div>
                      <div className="text-white font-medium">{selectedTask.title}</div>
                      {selectedTask.description && (
                        <div className="text-sm text-gray-400 mt-2 line-clamp-2">{selectedTask.description}</div>
                      )}
                    </div>
                  )}

                  <div>
                    <label className="text-sm font-medium mb-2 block text-gray-300">Prompt Template</label>
                    <Select value={selectedTemplateId} onValueChange={setSelectedTemplateId}>
                      <SelectTrigger className="bg-[#161b22] border-gray-700 text-white h-12">
                        <SelectValue placeholder="Choose a template..." />
                      </SelectTrigger>
                      <SelectContent className="bg-[#161b22] border-gray-700">
                        {templates.length === 0 ? (
                          <div className="p-3 text-sm text-gray-500 text-center">
                            No templates yet. Create one in Settings.
                          </div>
                        ) : (
                          templates.map((template) => (
                            <SelectItem key={template.id} value={template.id} className="text-white">
                              <div className="flex items-center gap-2">
                                <span>{template.name}</span>
                                <span className="text-xs text-gray-500">({template.target_tool})</span>
                              </div>
                            </SelectItem>
                          ))
                        )}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    onClick={handleGeneratePrompt}
                    disabled={!selectedTaskId || !selectedTemplateId || generating}
                    className="w-full h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium rounded-xl"
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    {generating ? 'Generating...' : 'Generate Prompt'}
                  </Button>
                </div>
              </div>

              {/* Generated Prompt */}
              {generatedPrompt && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-[#0d1117] border border-gray-800 rounded-2xl overflow-hidden"
                >
                  <div className="p-4 border-b border-gray-800 bg-gradient-to-r from-green-600/10 to-emerald-600/10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileCode className="w-5 h-5 text-green-400" />
                      <h2 className="font-semibold text-white">Generated Prompt</h2>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleCopyPrompt}
                      className="gap-2 border-gray-600 text-white hover:bg-white/10 bg-transparent"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-green-400" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy
                        </>
                      )}
                    </Button>
                  </div>
                  <div className="p-4">
                    <Textarea
                      value={generatedPrompt}
                      readOnly
                      className="bg-[#161b22] border-gray-700 min-h-[400px] font-mono text-sm text-gray-300 resize-none"
                    />
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}