import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSearchParams, Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft, Plus, Filter, Sparkles, Copy, Check, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { TaskDevPromptModal } from "@/components/TaskDevPromptModal";
import { PromptHistoryPanel } from "@/components/PromptHistoryPanel";
import toast from "react-hot-toast";

const statusColumns = [
  { value: 'todo', label: 'To Do', color: 'bg-gray-600' },
  { value: 'in_progress', label: 'In Progress', color: 'bg-blue-600' },
  { value: 'blocked', label: 'Blocked', color: 'bg-red-600' },
  { value: 'done', label: 'Done', color: 'bg-green-600' },
];

export default function TaskBoard() {
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get('projectId');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedTask, setSelectedTask] = useState(null);
  const [devPromptTaskId, setDevPromptTaskId] = useState(null);
  const [showDevPrompt, setShowDevPrompt] = useState(false);
  const [activeTab, setActiveTab] = useState('details');

  const queryClient = useQueryClient();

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

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
  });

  const { data: templates = [] } = useQuery({
    queryKey: ['templates', user?.workspace_id],
    queryFn: () => base44.entities.PromptTemplate.filter({ workspace_id: user.workspace_id }),
    enabled: !!user?.workspace_id,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Task.update(id, data),
    onSuccess: async () => {
      queryClient.invalidateQueries(['tasks']);
      // Refresh project stage after task status change
      if (projectId) {
        try {
          await base44.functions.invoke('refreshMvpStage', { project_id: projectId });
        } catch (err) {
          console.error('Failed to refresh stage:', err);
        }
      }
    },
  });

  const filteredTasks = filterCategory === 'all' 
    ? tasks 
    : tasks.filter(t => t.category === filterCategory);

  const handleStatusChange = (taskId, newStatus) => {
    updateMutation.mutate({ id: taskId, data: { status: newStatus } });
  };

  // Prompt generation state
  const [selectedTemplateId, setSelectedTemplateId] = useState(null);
  const [promptModel, setPromptModel] = useState('');
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [currentPromptInstanceId, setCurrentPromptInstanceId] = useState(null);
  const [currentVersion, setCurrentVersion] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [rating, setRating] = useState(null);
  const [workedWell, setWorkedWell] = useState(null);
  const [feedbackReason, setFeedbackReason] = useState('');
  const [feedbackNotes, setFeedbackNotes] = useState('');
  const [isSavingFeedback, setIsSavingFeedback] = useState(false);
  const [feedbackSaved, setFeedbackSaved] = useState(false);

  const handleGeneratePrompt = async (taskId) => {
    if (!selectedTemplateId) {
      toast.error('Please select a prompt template');
      return;
    }

    setIsGenerating(true);
    setGeneratedPrompt('');
    setCurrentPromptInstanceId(null);
    setCurrentVersion(null);
    setRating(null);
    setWorkedWell(null);
    setFeedbackReason('');
    setFeedbackNotes('');
    setFeedbackSaved(false);
    
    try {
      const response = await base44.functions.invoke('generatePrompt', {
        task_id: taskId,
        prompt_template_id: selectedTemplateId,
        model: promptModel || undefined
      });
      
      setGeneratedPrompt(response.data.prompt_text);
      setCurrentPromptInstanceId(response.data.prompt_instance_id);
      setCurrentVersion(response.data.version);
      toast.success(`Prompt v${response.data.version} generated successfully`);
    } catch (error) {
      toast.error('Failed to generate prompt');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveFeedback = async () => {
    if (!currentPromptInstanceId) return;

    setIsSavingFeedback(true);
    setFeedbackSaved(false);

    try {
      await base44.functions.invoke('updatePromptFeedback', {
        prompt_instance_id: currentPromptInstanceId,
        rating: rating || undefined,
        worked_well: workedWell,
        reason: feedbackReason || undefined,
        notes: feedbackNotes || undefined
      });
      
      setFeedbackSaved(true);
      toast.success('Feedback saved');
    } catch (error) {
      toast.error('Failed to save feedback');
    } finally {
      setIsSavingFeedback(false);
    }
  };

  const handleCopyPrompt = () => {
    if (generatedPrompt) {
      navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      toast.success('Copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    }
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
              <h1 className="text-4xl font-bold mb-2">Task Board</h1>
              <p className="text-gray-400">{project?.name}</p>
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="bg-gray-800 border-gray-700 w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="ui">UI</SelectItem>
                  <SelectItem value="backend">Backend</SelectItem>
                  <SelectItem value="data">Data</SelectItem>
                  <SelectItem value="integration">Integration</SelectItem>
                  <SelectItem value="copy">Copy</SelectItem>
                  <SelectItem value="qa">QA</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {statusColumns.map((column) => {
            const columnTasks = filteredTasks.filter(t => t.status === column.value);
            
            return (
              <div key={column.value} className="space-y-3">
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-3 h-3 rounded-full ${column.color}`} />
                  <h3 className="font-semibold">{column.label}</h3>
                  <span className="text-xs text-gray-400">({columnTasks.length})</span>
                </div>
                
                <div className="space-y-2">
                  {columnTasks.map((task) => (
                    <Dialog key={task.id}>
                      <DialogTrigger asChild>
                        <Card className="bg-gray-800/50 border-gray-700 hover:border-blue-500 transition-all cursor-pointer group">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex-1">
                                <h4 className="font-medium mb-2 line-clamp-2">{task.title}</h4>
                                <div className="flex items-center gap-2 text-xs">
                                  <span className="px-2 py-0.5 bg-gray-700 rounded">{task.category}</span>
                                  <span className="px-2 py-0.5 bg-gray-700 rounded">{task.complexity}</span>
                                </div>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setDevPromptTaskId(task.id);
                                  setShowDevPrompt(true);
                                }}
                                className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-purple-400 h-8 w-8"
                                title="Generate dev prompt"
                              >
                                <Code className="w-4 h-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </DialogTrigger>
                      <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
                        <DialogHeader>
                          <DialogTitle>{task.title}</DialogTitle>
                        </DialogHeader>
                        
                        {/* Tabs */}
                        <div className="flex gap-4 border-b border-gray-700 pb-2">
                          <button
                            type="button"
                            onClick={() => setActiveTab('details')}
                            className={`text-sm font-medium pb-1 transition-colors ${
                              activeTab === 'details'
                                ? 'text-white border-b-2 border-purple-500'
                                : 'text-gray-400 hover:text-white'
                            }`}
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveTab('history')}
                            className={`text-sm font-medium pb-1 transition-colors ${
                              activeTab === 'history'
                                ? 'text-white border-b-2 border-purple-500'
                                : 'text-gray-400 hover:text-white'
                            }`}
                          >
                            Prompt History
                          </button>
                        </div>

                        <div className="flex-1 overflow-auto">
                          {activeTab === 'details' && (
                        <div className="space-y-4">
                          <div>
                            <label className="text-sm text-gray-400">Description</label>
                            <p className="mt-1">{task.description || 'No description'}</p>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="text-sm text-gray-400">Category</label>
                              <p className="mt-1">{task.category}</p>
                            </div>
                            <div>
                              <label className="text-sm text-gray-400">Complexity</label>
                              <p className="mt-1">{task.complexity.toUpperCase()}</p>
                            </div>
                            <div>
                              <label className="text-sm text-gray-400">Status</label>
                              <Select
                                value={task.status}
                                onValueChange={(value) => handleStatusChange(task.id, value)}
                              >
                                <SelectTrigger className="bg-gray-900 border-gray-700 mt-1">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="bg-gray-800 border-gray-700">
                                  <SelectItem value="todo">To Do</SelectItem>
                                  <SelectItem value="in_progress">In Progress</SelectItem>
                                  <SelectItem value="blocked">Blocked</SelectItem>
                                  <SelectItem value="done">Done</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            {task.estimated_minutes && (
                              <div>
                                <label className="text-sm text-gray-400">Estimated Time</label>
                                <p className="mt-1">{task.estimated_minutes} minutes</p>
                              </div>
                            )}
                          </div>
                          {/* Prompt Studio */}
                          <div className="pt-4 border-t border-gray-700 space-y-3">
                            <h4 className="text-sm font-semibold flex items-center gap-2">
                              <Sparkles className="w-4 h-4 text-purple-400" />
                              Prompt Studio
                            </h4>
                            
                            <div className="space-y-2">
                              <div>
                                <label className="text-xs text-gray-400 mb-1 block">Template</label>
                                <Select
                                  value={selectedTemplateId || ''}
                                  onValueChange={setSelectedTemplateId}
                                >
                                  <SelectTrigger className="bg-gray-900 border-gray-700">
                                    <SelectValue placeholder="Select template..." />
                                  </SelectTrigger>
                                  <SelectContent className="bg-gray-800 border-gray-700">
                                    {templates.map((tpl) => (
                                      <SelectItem key={tpl.id} value={tpl.id}>
                                        {tpl.name} {tpl.use_case && `– ${tpl.use_case}`}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>

                              <div>
                                <label className="text-xs text-gray-400 mb-1 block">Model (optional)</label>
                                <input
                                  type="text"
                                  className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-sm text-white placeholder-gray-500"
                                  placeholder="claude-3.5, gpt-4, etc."
                                  value={promptModel}
                                  onChange={(e) => setPromptModel(e.target.value)}
                                />
                              </div>

                              <Button
                                onClick={() => handleGeneratePrompt(task.id)}
                                disabled={isGenerating || !selectedTemplateId}
                                className="w-full bg-purple-600 hover:bg-purple-700"
                              >
                                <Sparkles className="w-4 h-4 mr-2" />
                                {isGenerating ? 'Generating...' : 'Generate Prompt'}
                              </Button>

                              {generatedPrompt && (
                                <div className="space-y-3">
                                  <div className="flex items-center justify-between">
                                    <label className="text-xs text-gray-400">
                                      Generated Prompt {currentVersion && <span className="text-purple-400">(v{currentVersion})</span>}
                                    </label>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={handleCopyPrompt}
                                      className="h-7 px-2 text-xs"
                                    >
                                      {copied ? (
                                        <>
                                          <Check className="w-3 h-3 mr-1" />
                                          Copied
                                        </>
                                      ) : (
                                        <>
                                          <Copy className="w-3 h-3 mr-1" />
                                          Copy
                                        </>
                                      )}
                                    </Button>
                                  </div>
                                  <Textarea
                                    readOnly
                                    value={generatedPrompt}
                                    className="bg-gray-900 border-gray-700 font-mono text-xs h-64 resize-none"
                                  />

                                  {/* Feedback Section */}
                                  <div className="border-t border-gray-700 pt-3 space-y-2">
                                    <div className="flex items-center justify-between">
                                      <span className="text-xs font-semibold text-gray-300">Prompt Feedback</span>
                                      {feedbackSaved && <span className="text-xs text-green-400">✓ Saved</span>}
                                    </div>

                                    <div className="flex items-center gap-2">
                                      <span className="text-xs text-gray-400">Rating:</span>
                                      {[1, 2, 3, 4, 5].map((n) => (
                                        <button
                                          key={n}
                                          type="button"
                                          onClick={() => setRating(n)}
                                          className={`text-lg ${rating === n ? 'text-yellow-400' : 'text-gray-600'} hover:text-yellow-400`}
                                        >
                                          ★
                                        </button>
                                      ))}
                                    </div>

                                    <div className="flex items-center gap-2">
                                      <span className="text-xs text-gray-400">Worked well?</span>
                                      <button
                                        type="button"
                                        onClick={() => setWorkedWell(true)}
                                        className={`px-3 py-1 text-xs rounded border ${
                                          workedWell === true 
                                            ? 'bg-green-600 border-green-500 text-white' 
                                            : 'border-gray-700 text-gray-400 hover:border-green-600'
                                        }`}
                                      >
                                        Yes
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setWorkedWell(false)}
                                        className={`px-3 py-1 text-xs rounded border ${
                                          workedWell === false 
                                            ? 'bg-red-600 border-red-500 text-white' 
                                            : 'border-gray-700 text-gray-400 hover:border-red-600'
                                        }`}
                                      >
                                        No
                                      </button>
                                    </div>

                                    <input
                                      type="text"
                                      className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded text-xs text-white placeholder-gray-500"
                                      placeholder="Short reason (e.g., 'too vague', 'perfect')"
                                      value={feedbackReason}
                                      onChange={(e) => setFeedbackReason(e.target.value)}
                                    />

                                    <Textarea
                                      className="bg-gray-900 border-gray-700 text-xs h-16"
                                      placeholder="Notes on what worked or should change..."
                                      value={feedbackNotes}
                                      onChange={(e) => setFeedbackNotes(e.target.value)}
                                    />

                                    <Button
                                      size="sm"
                                      onClick={handleSaveFeedback}
                                      disabled={isSavingFeedback}
                                      className="w-full bg-blue-600 hover:bg-blue-700 text-xs"
                                    >
                                      {isSavingFeedback ? 'Saving...' : 'Save Feedback'}
                                    </Button>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                          )}

                          {activeTab === 'history' && (
                            <div className="py-4">
                              <PromptHistoryPanel taskId={task.id} />
                            </div>
                          )}
                        </div>
                      </DialogContent>
                    </Dialog>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      {/* Dev Prompt Modal */}
      <TaskDevPromptModal
        taskId={devPromptTaskId}
        isOpen={showDevPrompt}
        onClose={() => {
          setShowDevPrompt(false);
          setDevPromptTaskId(null);
        }}
      />
      </div>
    </div>
  );
}