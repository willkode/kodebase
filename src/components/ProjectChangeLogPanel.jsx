import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Clock, Milestone, FileText, Rocket, Trash2, Edit2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import toast from "react-hot-toast";

const typeConfig = {
  note: { label: 'Note', icon: FileText, color: 'text-blue-400', bg: 'bg-blue-500/20' },
  milestone: { label: 'Milestone', icon: Milestone, color: 'text-green-400', bg: 'bg-green-500/20' },
  update: { label: 'Update', icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
  release: { label: 'Release', icon: Rocket, color: 'text-purple-400', bg: 'bg-purple-500/20' },
};

export function ProjectChangeLogPanel({ projectId }) {
  const [showForm, setShowForm] = useState(false);
  const [newEntry, setNewEntry] = useState({ type: 'note', title: '', content: '' });
  const queryClient = useQueryClient();

  const { data: entries = [], isLoading } = useQuery({
    queryKey: ['changelog', projectId],
    queryFn: () => base44.entities.ProjectChangeLog.filter({ project_id: projectId }, '-created_date'),
    enabled: !!projectId,
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.ProjectChangeLog.create({ ...data, project_id: projectId }),
    onSuccess: () => {
      queryClient.invalidateQueries(['changelog']);
      setNewEntry({ type: 'note', title: '', content: '' });
      setShowForm(false);
      toast.success('Entry added');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.ProjectChangeLog.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries(['changelog']);
      toast.success('Entry deleted');
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newEntry.title.trim()) {
      toast.error('Please enter a title');
      return;
    }
    createMutation.mutate(newEntry);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-purple-400" />
          Change Log
        </h3>
        <Button
          onClick={() => setShowForm(!showForm)}
          variant="outline"
          size="sm"
          className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10 bg-transparent"
        >
          <Plus className="w-4 h-4 mr-1" />
          Add Entry
        </Button>
      </div>

      {showForm && (
        <Card className="bg-[#161b22] border-purple-500/30">
          <CardContent className="p-4">
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="flex gap-3">
                <Select
                  value={newEntry.type}
                  onValueChange={(value) => setNewEntry({ ...newEntry, type: value })}
                >
                  <SelectTrigger className="w-36 bg-[#0d1117] border-gray-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#161b22] border-gray-700">
                    {Object.entries(typeConfig).map(([key, config]) => (
                      <SelectItem key={key} value={key} className="text-white">
                        <div className="flex items-center gap-2">
                          <config.icon className={`w-4 h-4 ${config.color}`} />
                          {config.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  placeholder="Entry title"
                  value={newEntry.title}
                  onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
                  className="flex-1 bg-[#0d1117] border-gray-700 text-white placeholder-gray-500"
                />
              </div>
              <Textarea
                placeholder="Details (optional)"
                value={newEntry.content}
                onChange={(e) => setNewEntry({ ...newEntry, content: e.target.value })}
                className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 min-h-[80px]"
              />
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="ghost" onClick={() => setShowForm(false)} className="text-gray-400">
                  Cancel
                </Button>
                <Button type="submit" disabled={createMutation.isPending} className="bg-purple-600 hover:bg-purple-700">
                  {createMutation.isPending ? 'Adding...' : 'Add Entry'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {isLoading ? (
        <div className="text-center py-8 text-gray-400">Loading...</div>
      ) : entries.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">No changelog entries yet</p>
          <p className="text-xs text-gray-600 mt-1">Add notes, milestones, or updates to track progress</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-[400px] overflow-auto pr-2">
          {entries.map((entry) => {
            const config = typeConfig[entry.type] || typeConfig.note;
            const Icon = config.icon;
            return (
              <div
                key={entry.id}
                className="group p-4 bg-[#0d1117] rounded-xl border border-gray-800 hover:border-gray-700 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${config.bg}`}>
                      <Icon className={`w-4 h-4 ${config.color}`} />
                    </div>
                    <div>
                      <h4 className="font-medium text-white">{entry.title}</h4>
                      {entry.content && (
                        <p className="text-sm text-gray-400 mt-1">{entry.content}</p>
                      )}
                      <p className="text-xs text-gray-600 mt-2">
                        {new Date(entry.created_date).toLocaleDateString()} at {new Date(entry.created_date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteMutation.mutate(entry.id)}
                    className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}