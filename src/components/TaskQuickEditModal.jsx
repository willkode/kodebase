import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckSquare, Circle, Clock, AlertTriangle, Loader2, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

const statusConfig = [
  { value: 'todo', label: 'To Do', icon: Circle, color: 'text-gray-400', bg: 'bg-gray-500/20' },
  { value: 'in_progress', label: 'In Progress', icon: Clock, color: 'text-blue-400', bg: 'bg-blue-500/20' },
  { value: 'blocked', label: 'Blocked', icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/20' },
  { value: 'done', label: 'Done', icon: CheckSquare, color: 'text-green-400', bg: 'bg-green-500/20' },
];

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
  s: { label: 'Small', color: 'text-green-400' },
  m: { label: 'Medium', color: 'text-yellow-400' },
  l: { label: 'Large', color: 'text-red-400' },
};

export default function TaskQuickEditModal({ task, isOpen, onClose }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'todo',
    category: 'ui',
    complexity: 'm',
  });

  const queryClient = useQueryClient();

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'todo',
        category: task.category || 'ui',
        complexity: task.complexity || 'm',
      });
    }
  }, [task]);

  const updateMutation = useMutation({
    mutationFn: (data) => base44.entities.Task.update(task.id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['tasks']);
      toast.success('Task updated');
      onClose();
    },
    onError: () => {
      toast.error('Failed to update task');
    }
  });

  const deleteMutation = useMutation({
    mutationFn: () => base44.entities.Task.delete(task.id),
    onSuccess: () => {
      queryClient.invalidateQueries(['tasks']);
      toast.success('Task deleted');
      onClose();
    },
    onError: () => {
      toast.error('Failed to delete task');
    }
  });

  const handleSave = () => {
    if (!formData.title.trim()) {
      toast.error('Title is required');
      return;
    }
    updateMutation.mutate(formData);
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      deleteMutation.mutate();
    }
  };

  const currentStatus = statusConfig.find(s => s.value === formData.status) || statusConfig[0];
  const StatusIcon = currentStatus.icon;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#0d1117] border-gray-800 text-white sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-white flex items-center gap-3">
            <div className={`p-2 rounded-lg ${currentStatus.bg}`}>
              <StatusIcon className={`w-5 h-5 ${currentStatus.color}`} />
            </div>
            Edit Task
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5 mt-4">
          {/* Title */}
          <div>
            <label className="text-sm font-medium text-gray-300 mb-2 block">Title</label>
            <Input
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Task title"
              className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500 h-11 rounded-lg"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium text-gray-300 mb-2 block">Description</label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Task description (optional)"
              className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500 min-h-[80px] rounded-lg"
            />
          </div>

          {/* Status */}
          <div>
            <label className="text-sm font-medium text-gray-300 mb-2 block">Status</label>
            <div className="grid grid-cols-4 gap-2">
              {statusConfig.map((status) => {
                const Icon = status.icon;
                const isSelected = formData.status === status.value;
                return (
                  <button
                    key={status.value}
                    onClick={() => setFormData({ ...formData, status: status.value })}
                    className={`p-3 rounded-lg border transition-all flex flex-col items-center gap-1.5 ${
                      isSelected 
                        ? `${status.bg} border-current ${status.color}` 
                        : 'bg-[#161b22] border-gray-700 text-gray-400 hover:border-gray-600'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-xs font-medium">{status.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category & Complexity */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">Category</label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger className="bg-[#161b22] border-gray-700 text-white h-11 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#161b22] border-gray-700">
                  {Object.entries(categoryConfig).map(([key, config]) => (
                    <SelectItem key={key} value={key} className="text-white">
                      <span className={config.color}>{config.label}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">Complexity</label>
              <Select
                value={formData.complexity}
                onValueChange={(value) => setFormData({ ...formData, complexity: value })}
              >
                <SelectTrigger className="bg-[#161b22] border-gray-700 text-white h-11 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#161b22] border-gray-700">
                  {Object.entries(complexityConfig).map(([key, config]) => (
                    <SelectItem key={key} value={key} className="text-white">
                      <span className={config.color}>{config.label}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-800">
            <Button
              variant="ghost"
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
            
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={onClose}
                className="border-gray-700 text-white hover:bg-white/5 bg-transparent rounded-lg"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                disabled={updateMutation.isPending}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg"
              >
                {updateMutation.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : null}
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}