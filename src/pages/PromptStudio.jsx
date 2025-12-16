import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSearchParams, Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft, Sparkles, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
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

  const queryClient = useQueryClient();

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link to={createPageUrl('ProjectOverview') + `?id=${projectId}`}>
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Project
            </Button>
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Prompt Studio
              </h1>
              <p className="text-gray-400">{project?.name}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Task Selector */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg">Select Task</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {tasks.length === 0 ? (
                <p className="text-sm text-gray-400">No tasks available</p>
              ) : (
                tasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => setSelectedTaskId(task.id)}
                    className={`p-3 rounded-lg cursor-pointer transition-all ${
                      selectedTaskId === task.id
                        ? 'bg-blue-600/20 border-2 border-blue-500'
                        : 'bg-gray-900/50 border-2 border-transparent hover:border-gray-600'
                    }`}
                  >
                    <div className="font-medium text-sm mb-1">{task.title}</div>
                    <div className="flex gap-2 text-xs">
                      <span className="px-2 py-0.5 bg-gray-700 rounded">{task.category}</span>
                      <span className="px-2 py-0.5 bg-gray-700 rounded">{task.status}</span>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Prompt Generator */}
          <div className="lg:col-span-2 space-y-6">
            {/* Template Selection & Generation */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg">Generate Prompt</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedTask && (
                  <div className="p-3 bg-blue-600/10 border border-blue-500/30 rounded-lg">
                    <div className="text-sm font-medium mb-1">Selected Task</div>
                    <div className="text-gray-300">{selectedTask.title}</div>
                    <div className="text-xs text-gray-400 mt-1">{selectedTask.description}</div>
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium mb-2 block">Prompt Template</label>
                  <Select value={selectedTemplateId} onValueChange={setSelectedTemplateId}>
                    <SelectTrigger className="bg-gray-900 border-gray-700">
                      <SelectValue placeholder="Choose a template..." />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700">
                      {templates.map((template) => (
                        <SelectItem key={template.id} value={template.id}>
                          {template.name} ({template.target_tool})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={handleGeneratePrompt}
                  disabled={!selectedTaskId || !selectedTemplateId || generating}
                  className="w-full bg-purple-600 hover:bg-purple-700"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  {generating ? 'Generating...' : 'Generate Prompt'}
                </Button>
              </CardContent>
            </Card>

            {/* Generated Prompt */}
            {generatedPrompt && (
              <Card className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Generated Prompt</CardTitle>
                    {/* No white background buttons - use dark styling */}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleCopyPrompt}
                      className="gap-2 border-gray-600 text-white hover:bg-gray-700"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4" />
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
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={generatedPrompt}
                    readOnly
                    className="bg-gray-900 border-gray-700 min-h-[400px] font-mono text-sm"
                  />
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}