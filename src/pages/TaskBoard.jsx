import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSearchParams, Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft, Filter, Sparkles, Code, CheckSquare, Clock, AlertTriangle, Circle, MoreHorizontal, GripVertical, LayoutGrid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { TaskDevPromptModal } from "@/components/TaskDevPromptModal";
import { TaskDetailModal } from "@/components/TaskDetailModal";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import NoIndex from "@/components/seo/NoIndex";

const statusColumns = [
  { value: 'todo', label: 'To Do', icon: Circle, color: 'text-gray-400', bgColor: 'bg-gray-500/20', borderColor: 'border-gray-500/30', gradient: 'from-gray-500 to-gray-600' },
  { value: 'in_progress', label: 'In Progress', icon: Clock, color: 'text-blue-400', bgColor: 'bg-blue-500/20', borderColor: 'border-blue-500/30', gradient: 'from-blue-500 to-cyan-500' },
  { value: 'blocked', label: 'Blocked', icon: AlertTriangle, color: 'text-red-400', bgColor: 'bg-red-500/20', borderColor: 'border-red-500/30', gradient: 'from-red-500 to-rose-500' },
  { value: 'done', label: 'Done', icon: CheckSquare, color: 'text-green-400', bgColor: 'bg-green-500/20', borderColor: 'border-green-500/30', gradient: 'from-green-500 to-emerald-500' },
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
  s: { label: 'S', color: 'text-green-400', bg: 'bg-green-500/20' },
  m: { label: 'M', color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
  l: { label: 'L', color: 'text-red-400', bg: 'bg-red-500/20' },
};

export default function TaskBoard() {
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get('projectId');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [devPromptTaskId, setDevPromptTaskId] = useState(null);
  const [showDevPrompt, setShowDevPrompt] = useState(false);
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' or 'list'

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
    onSuccess: async () => {
      queryClient.invalidateQueries(['tasks']);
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
    toast.success(`Task moved to ${statusColumns.find(s => s.value === newStatus)?.label}`);
  };

  const handleDragEnd = (result) => {
    const { destination, source, draggableId } = result;
    
    if (!destination) return;
    if (destination.droppableId === source.droppableId) return;
    
    const newStatus = destination.droppableId;
    handleStatusChange(draggableId, newStatus);
  };

  // Stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'done').length;
  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <NoIndex />
      {/* Hero Header */}
      <div className="relative overflow-hidden border-b border-gray-800/50">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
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
                <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl">
                  <CheckSquare className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">Task Board</h1>
                  <p className="text-gray-400">{project?.name}</p>
                </div>
              </div>

              {/* Right: Stats & Filter */}
              <div className="flex flex-wrap items-center gap-4">
                {/* Progress */}
                <div className="flex items-center gap-3 px-4 py-2.5 bg-[#161b22] border border-gray-800 rounded-xl">
                  <div className="text-sm text-gray-400">Progress</div>
                  <div className="w-24 h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="text-sm font-medium text-white">{progress}%</div>
                </div>

                {/* View Toggle */}
                <div className="flex items-center bg-[#161b22] border border-gray-800 rounded-xl p-1">
                  <button
                    onClick={() => setViewMode('kanban')}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      viewMode === 'kanban'
                        ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                    Kanban
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      viewMode === 'list'
                        ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <List className="w-4 h-4" />
                    List
                  </button>
                </div>

                {/* Filter */}
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-500" />
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger className="w-40 h-10 bg-[#161b22] border-gray-800 rounded-xl text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#161b22] border-gray-800">
                      <SelectItem value="all" className="text-white">All Categories</SelectItem>
                      {Object.entries(categoryConfig).map(([key, config]) => (
                        <SelectItem key={key} value={key} className="text-white">
                          {config.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-6 mt-6">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-500">Total:</span>
                <span className="font-semibold text-white">{totalTasks}</span>
              </div>
              {statusColumns.map(col => {
                const count = tasks.filter(t => t.status === col.value).length;
                return (
                  <div key={col.value} className="flex items-center gap-1.5 text-sm">
                    <col.icon className={`w-4 h-4 ${col.color}`} />
                    <span className="text-gray-400">{count}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {viewMode === 'kanban' ? (
          /* Kanban Board */
          <DragDropContext onDragEnd={handleDragEnd}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {statusColumns.map((column, colIdx) => {
                const columnTasks = filteredTasks.filter(t => t.status === column.value);
                const Icon = column.icon;
                
                return (
                  <motion.div 
                    key={column.value}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: colIdx * 0.1 }}
                    className="space-y-4"
                  >
                    {/* Column Header */}
                    <div className={`flex items-center justify-between p-3 rounded-xl ${column.bgColor} border ${column.borderColor}`}>
                      <div className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 ${column.color}`} />
                        <h3 className={`font-semibold ${column.color}`}>{column.label}</h3>
                      </div>
                      <span className={`text-sm font-medium px-2 py-0.5 rounded-lg ${column.bgColor} ${column.color}`}>
                        {columnTasks.length}
                      </span>
                    </div>
                    
                    {/* Tasks */}
                    <Droppable droppableId={column.value}>
                      {(provided, snapshot) => (
                        <div 
                          ref={provided.innerRef}
                          {...provided.droppableProps}
                          className={`space-y-3 min-h-[200px] p-2 rounded-xl transition-colors ${
                            snapshot.isDraggingOver ? 'bg-white/5 ring-2 ring-purple-500/30' : ''
                          }`}
                        >
                          {columnTasks.map((task, idx) => (
                            <Draggable key={task.id} draggableId={task.id} index={idx}>
                              {(provided, snapshot) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  className={snapshot.isDragging ? 'opacity-90' : ''}
                                >
                                  <Card 
                                    className={`group bg-[#161b22] border-gray-800 hover:border-gray-700 transition-all cursor-pointer overflow-hidden ${
                                      snapshot.isDragging ? 'shadow-xl shadow-purple-500/20 ring-2 ring-purple-500/50' : ''
                                    }`}
                                    onClick={() => setSelectedTaskId(task.id)}
                                  >
                                    <div className={`h-1 bg-gradient-to-r ${column.gradient}`} />
                                    <CardContent className="p-4">
                                      <div className="flex items-start justify-between gap-2 mb-3">
                                        <div className="flex items-start gap-2 flex-1">
                                          <div 
                                            {...provided.dragHandleProps}
                                            className="mt-0.5 text-gray-600 hover:text-gray-400 cursor-grab active:cursor-grabbing"
                                            onClick={(e) => e.stopPropagation()}
                                          >
                                            <GripVertical className="w-4 h-4" />
                                          </div>
                                          <h4 className="font-medium text-white line-clamp-2 text-sm leading-snug flex-1">
                                            {task.title}
                                          </h4>
                                        </div>
                                        <DropdownMenu>
                                          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                            <Button
                                              variant="ghost"
                                              size="sm"
                                              className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 text-gray-400 hover:text-white hover:bg-white/10"
                                            >
                                              <MoreHorizontal className="w-4 h-4" />
                                            </Button>
                                          </DropdownMenuTrigger>
                                          <DropdownMenuContent align="end" className="bg-[#1c2128] border-gray-700">
                                            {statusColumns.filter(s => s.value !== task.status).map(status => (
                                              <DropdownMenuItem 
                                                key={status.value}
                                                onClick={(e) => {
                                                  e.stopPropagation();
                                                  handleStatusChange(task.id, status.value);
                                                }}
                                                className="text-gray-300 hover:text-white focus:text-white"
                                              >
                                                <status.icon className={`w-4 h-4 mr-2 ${status.color}`} />
                                                Move to {status.label}
                                              </DropdownMenuItem>
                                            ))}
                                            <DropdownMenuItem 
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                setDevPromptTaskId(task.id);
                                                setShowDevPrompt(true);
                                              }}
                                              className="text-purple-400 hover:text-purple-300 focus:text-purple-300"
                                            >
                                              <Code className="w-4 h-4 mr-2" />
                                              Generate Prompt
                                            </DropdownMenuItem>
                                          </DropdownMenuContent>
                                        </DropdownMenu>
                                      </div>
                                      
                                      {/* Tags */}
                                      <div className="flex flex-wrap items-center gap-2 ml-6">
                                        {task.category && categoryConfig[task.category] && (
                                          <span className={`text-xs px-2 py-0.5 rounded-md ${categoryConfig[task.category].bg} ${categoryConfig[task.category].color}`}>
                                            {categoryConfig[task.category].label}
                                          </span>
                                        )}
                                        {task.complexity && complexityConfig[task.complexity] && (
                                          <span className={`text-xs px-2 py-0.5 rounded-md ${complexityConfig[task.complexity].bg} ${complexityConfig[task.complexity].color}`}>
                                            {complexityConfig[task.complexity].label}
                                          </span>
                                        )}
                                      </div>

                                      {/* Prompt Button */}
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setDevPromptTaskId(task.id);
                                          setShowDevPrompt(true);
                                        }}
                                        className="w-full mt-3 h-8 text-xs opacity-0 group-hover:opacity-100 transition-opacity text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 border border-purple-500/30"
                                      >
                                        <Sparkles className="w-3 h-3 mr-1.5" />
                                        Dev Prompt
                                      </Button>
                                    </CardContent>
                                  </Card>
                                </div>
                              )}
                            </Draggable>
                          ))}
                          {provided.placeholder}

                          {columnTasks.length === 0 && !snapshot.isDraggingOver && (
                            <div className="flex flex-col items-center justify-center py-8 text-center">
                              <div className={`p-3 rounded-xl ${column.bgColor} mb-3`}>
                                <Icon className={`w-6 h-6 ${column.color} opacity-50`} />
                              </div>
                              <p className="text-sm text-gray-500">No tasks</p>
                            </div>
                          )}
                        </div>
                      )}
                    </Droppable>
                  </motion.div>
                );
              })}
            </div>
          </DragDropContext>
        ) : (
          /* List View */
          <div className="space-y-3">
            {/* List Header */}
            <div className="hidden md:grid md:grid-cols-12 gap-4 px-4 py-3 text-sm font-medium text-gray-400 border-b border-gray-800">
              <div className="col-span-5">Task</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-2">Category</div>
              <div className="col-span-2">Complexity</div>
              <div className="col-span-1">Actions</div>
            </div>

            {filteredTasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="p-4 rounded-xl bg-gray-500/20 mb-4">
                  <CheckSquare className="w-8 h-8 text-gray-400 opacity-50" />
                </div>
                <p className="text-gray-400">No tasks found</p>
              </div>
            ) : (
              filteredTasks.map((task, idx) => {
                const statusCol = statusColumns.find(s => s.value === task.status) || statusColumns[0];
                const StatusIcon = statusCol.icon;
                
                return (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.02 }}
                    onClick={() => setSelectedTaskId(task.id)}
                    className="group bg-[#161b22] border border-gray-800 hover:border-gray-700 rounded-xl p-4 cursor-pointer transition-all"
                  >
                    <div className="md:grid md:grid-cols-12 md:gap-4 md:items-center">
                      {/* Task Title */}
                      <div className="col-span-5 mb-3 md:mb-0">
                        <h4 className="font-medium text-white line-clamp-1">{task.title}</h4>
                        {task.description && (
                          <p className="text-sm text-gray-500 line-clamp-1 mt-1">{task.description}</p>
                        )}
                      </div>

                      {/* Status */}
                      <div className="col-span-2 mb-3 md:mb-0">
                        <Select
                          value={task.status || 'todo'}
                          onValueChange={(value) => {
                            handleStatusChange(task.id, value);
                          }}
                        >
                          <SelectTrigger 
                            onClick={(e) => e.stopPropagation()}
                            className={`h-8 w-fit gap-2 border-0 ${statusCol.bgColor} ${statusCol.color} rounded-lg text-xs font-medium`}
                          >
                            <StatusIcon className="w-3.5 h-3.5" />
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-[#161b22] border-gray-800">
                            {statusColumns.map(status => (
                              <SelectItem key={status.value} value={status.value} className="text-white">
                                <div className="flex items-center gap-2">
                                  <status.icon className={`w-4 h-4 ${status.color}`} />
                                  {status.label}
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Category */}
                      <div className="col-span-2 mb-3 md:mb-0">
                        {task.category && categoryConfig[task.category] ? (
                          <span className={`text-xs px-2.5 py-1 rounded-lg ${categoryConfig[task.category].bg} ${categoryConfig[task.category].color}`}>
                            {categoryConfig[task.category].label}
                          </span>
                        ) : (
                          <span className="text-xs text-gray-500">-</span>
                        )}
                      </div>

                      {/* Complexity */}
                      <div className="col-span-2 mb-3 md:mb-0">
                        {task.complexity && complexityConfig[task.complexity] ? (
                          <span className={`text-xs px-2.5 py-1 rounded-lg ${complexityConfig[task.complexity].bg} ${complexityConfig[task.complexity].color}`}>
                            {complexityConfig[task.complexity].label}
                          </span>
                        ) : (
                          <span className="text-xs text-gray-500">-</span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="col-span-1 flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDevPromptTaskId(task.id);
                            setShowDevPrompt(true);
                          }}
                          className="h-8 px-2 text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
                        >
                          <Sparkles className="w-4 h-4" />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-gray-400 hover:text-white hover:bg-white/10"
                            >
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-[#1c2128] border-gray-700">
                            {statusColumns.filter(s => s.value !== task.status).map(status => (
                              <DropdownMenuItem 
                                key={status.value}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleStatusChange(task.id, status.value);
                                }}
                                className="text-gray-300 hover:text-white focus:text-white"
                              >
                                <status.icon className={`w-4 h-4 mr-2 ${status.color}`} />
                                Move to {status.label}
                              </DropdownMenuItem>
                            ))}
                            <DropdownMenuItem 
                              onClick={(e) => {
                                e.stopPropagation();
                                setDevPromptTaskId(task.id);
                                setShowDevPrompt(true);
                              }}
                              className="text-purple-400 hover:text-purple-300 focus:text-purple-300"
                            >
                              <Code className="w-4 h-4 mr-2" />
                              Generate Prompt
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* Task Detail Modal */}
      <TaskDetailModal
        taskId={selectedTaskId}
        isOpen={!!selectedTaskId}
        onClose={() => setSelectedTaskId(null)}
        onStatusChange={handleStatusChange}
        onOpenDevPrompt={(taskId) => {
          setDevPromptTaskId(taskId);
          setShowDevPrompt(true);
        }}
      />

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
  );
}