import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSearchParams, Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft, Plus, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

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

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Task.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['tasks']);
    },
  });

  const filteredTasks = filterCategory === 'all' 
    ? tasks 
    : tasks.filter(t => t.category === filterCategory);

  const handleStatusChange = (taskId, newStatus) => {
    updateMutation.mutate({ id: taskId, data: { status: newStatus } });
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
                        <Card className="bg-gray-800/50 border-gray-700 hover:border-blue-500 transition-all cursor-pointer">
                          <CardContent className="p-4">
                            <h4 className="font-medium mb-2 line-clamp-2">{task.title}</h4>
                            <div className="flex items-center gap-2 text-xs">
                              <span className="px-2 py-0.5 bg-gray-700 rounded">{task.category}</span>
                              <span className="px-2 py-0.5 bg-gray-700 rounded">{task.complexity}</span>
                            </div>
                          </CardContent>
                        </Card>
                      </DialogTrigger>
                      <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>{task.title}</DialogTitle>
                        </DialogHeader>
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
                          <div className="pt-4 border-t border-gray-700">
                            <Link to={createPageUrl('PromptStudio') + `?projectId=${projectId}&taskId=${task.id}`}>
                              <Button className="w-full bg-purple-600 hover:bg-purple-700">
                                Generate AI Prompt
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}