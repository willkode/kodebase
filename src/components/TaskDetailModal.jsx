import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Circle, Clock, AlertTriangle, CheckSquare, Code, History, FileText, Save } from "lucide-react";
import { PromptHistoryPanel } from "@/components/PromptHistoryPanel";
import toast from "react-hot-toast";

const statusConfig = {
  todo: { label: 'To Do', icon: Circle, color: 'text-gray-400', bg: 'bg-gray-500/20' },
  in_progress: { label: 'In Progress', icon: Clock, color: 'text-blue-400', bg: 'bg-blue-500/20' },
  blocked: { label: 'Blocked', icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/20' },
  done: { label: 'Done', icon: CheckSquare, color: 'text-green-400', bg: 'bg-green-500/20' },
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

const complexityConfig = {
  s: { label: 'Small', time: '~30 min' },
  m: { label: 'Medium', time: '~2 hrs' },
  l: { label: 'Large', time: '~4+ hrs' },
};

export function TaskDetailModal({ taskId, isOpen, onClose, onStatusChange, onOpenDevPrompt }) {
  const [activeTab, setActiveTab] = useState('details');
  const [taskNotes, setTaskNotes] = useState('');
  const [notesChanged, setNotesChanged] = useState(false);

  const queryClient = useQueryClient();

  const { data: task, isLoading } = useQuery({
    queryKey: ['task-detail', taskId],
    queryFn: async () => {
      const tasks = await base44.entities.Task.filter({ id: taskId });
      return tasks[0] || null;
    },
    enabled: !!taskId && isOpen,
  });

  useEffect(() => {
    if (task) {
      setTaskNotes(task.notes || '');
      setNotesChanged(false);
    }
  }, [task]);

  const saveNotesMutation = useMutation({
    mutationFn: (notes) => base44.entities.Task.update(taskId, { notes }),
    onSuccess: () => {
      queryClient.invalidateQueries(['task-detail']);
      queryClient.invalidateQueries(['tasks']);
      setNotesChanged(false);
      toast.success('Notes saved');
    },
    onError: () => {
      toast.error('Failed to save notes');
    }
  });

  const handleNotesChange = (e) => {
    setTaskNotes(e.target.value);
    setNotesChanged(e.target.value !== (task?.notes || ''));
  };

  if (!isOpen) return null;

  const status = statusConfig[task?.status] || statusConfig.todo;
  const StatusIcon = status.icon;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#0d1117] border-gray-800 text-white max-w-2xl max-h-[85vh] overflow-hidden flex flex-col">
        <DialogHeader className="pb-4 border-b border-gray-800">
          <DialogTitle className="text-xl font-semibold text-white pr-8">
            {isLoading ? 'Loading...' : task?.title}
          </DialogTitle>
        </DialogHeader>

        {!isLoading && task && (
          <>
            {/* Tabs */}
            <div className="flex gap-1 p-1 bg-[#161b22] rounded-xl w-fit mt-4">
              <button
                onClick={() => setActiveTab('details')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'details'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Details
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                  activeTab === 'history'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <History className="w-4 h-4" />
                History
              </button>
              <button
                onClick={() => setActiveTab('notes')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                  activeTab === 'notes'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <FileText className="w-4 h-4" />
                Notes
              </button>
            </div>

            <div className="flex-1 overflow-auto mt-4">
              {activeTab === 'details' && (
                <div className="space-y-6">
                  {/* Status & Actions */}
                  <div className="flex items-center gap-3">
                    <Select
                      value={task.status}
                      onValueChange={(value) => onStatusChange(task.id, value)}
                    >
                      <SelectTrigger className={`w-44 h-10 rounded-xl border ${status.bg} border-gray-700`}>
                        <div className="flex items-center gap-2">
                          <StatusIcon className={`w-4 h-4 ${status.color}`} />
                          <span className={status.color}>{status.label}</span>
                        </div>
                      </SelectTrigger>
                      <SelectContent className="bg-[#161b22] border-gray-700">
                        {Object.entries(statusConfig).map(([key, config]) => (
                          <SelectItem key={key} value={key} className="text-white">
                            <div className="flex items-center gap-2">
                              <config.icon className={`w-4 h-4 ${config.color}`} />
                              {config.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Button
                      onClick={() => onOpenDevPrompt(task.id)}
                      variant="outline"
                      className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10 bg-transparent rounded-xl"
                    >
                      <Code className="w-4 h-4 mr-2" />
                      Dev Prompt
                    </Button>
                  </div>

                  {/* Description */}
                  {task.description && (
                    <div>
                      <label className="text-sm font-medium text-gray-400 mb-2 block">Description</label>
                      <p className="text-gray-300 text-sm leading-relaxed p-4 bg-[#161b22] rounded-xl border border-gray-800">
                        {task.description}
                      </p>
                    </div>
                  )}

                  {/* Metadata */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-[#161b22] rounded-xl border border-gray-800">
                      <label className="text-xs text-gray-500 mb-1 block">Category</label>
                      {task.category && categoryConfig[task.category] ? (
                        <span className={`text-sm font-medium px-2 py-1 rounded-lg ${categoryConfig[task.category].bg} ${categoryConfig[task.category].color}`}>
                          {categoryConfig[task.category].label}
                        </span>
                      ) : (
                        <span className="text-gray-400 text-sm">Not set</span>
                      )}
                    </div>
                    <div className="p-4 bg-[#161b22] rounded-xl border border-gray-800">
                      <label className="text-xs text-gray-500 mb-1 block">Complexity</label>
                      {task.complexity && complexityConfig[task.complexity] ? (
                        <div>
                          <span className="text-sm font-medium text-white">{complexityConfig[task.complexity].label}</span>
                          <span className="text-xs text-gray-500 ml-2">{complexityConfig[task.complexity].time}</span>
                        </div>
                      ) : (
                        <span className="text-gray-400 text-sm">Not set</span>
                      )}
                    </div>
                  </div>

                  {task.estimated_minutes && (
                    <div className="p-4 bg-[#161b22] rounded-xl border border-gray-800">
                      <label className="text-xs text-gray-500 mb-1 block">Estimated Time</label>
                      <span className="text-white font-medium">{task.estimated_minutes} minutes</span>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'history' && (
                <PromptHistoryPanel taskId={taskId} />
              )}

              {activeTab === 'notes' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      Task Notes
                    </label>
                    <Button
                      onClick={() => saveNotesMutation.mutate(taskNotes)}
                      disabled={!notesChanged || saveNotesMutation.isPending}
                      size="sm"
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50"
                    >
                      <Save className="w-4 h-4 mr-1" />
                      {saveNotesMutation.isPending ? 'Saving...' : 'Save'}
                    </Button>
                  </div>
                  <Textarea
                    value={taskNotes}
                    onChange={handleNotesChange}
                    placeholder="Add notes, implementation details, links, or any relevant information..."
                    className="min-h-[300px] bg-[#161b22] border-gray-700 text-white placeholder-gray-500 resize-none"
                  />
                  {notesChanged && (
                    <p className="text-xs text-yellow-400">You have unsaved changes</p>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}