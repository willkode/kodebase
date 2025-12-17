import React, { useState } from "react";
import { motion } from "framer-motion";
import { Layers, Target, Users, AlertTriangle, Wrench, Gift, CheckCircle2, Clock, Circle } from "lucide-react";
import TaskQuickEditModal from "@/components/TaskQuickEditModal";

const typeConfig = {
  problem: { label: 'Problems', icon: AlertTriangle, color: 'border-red-500', bg: 'bg-red-500/20', text: 'text-red-400', gradient: 'from-red-500 to-rose-500' },
  audience: { label: 'Audience', icon: Users, color: 'border-amber-500', bg: 'bg-amber-500/20', text: 'text-amber-400', gradient: 'from-amber-500 to-orange-500' },
  feature: { label: 'Features', icon: Layers, color: 'border-blue-500', bg: 'bg-blue-500/20', text: 'text-blue-400', gradient: 'from-blue-500 to-cyan-500' },
  user_flow: { label: 'User Flows', icon: Target, color: 'border-purple-500', bg: 'bg-purple-500/20', text: 'text-purple-400', gradient: 'from-purple-500 to-pink-500' },
  technical_requirement: { label: 'Technical', icon: Wrench, color: 'border-green-500', bg: 'bg-green-500/20', text: 'text-green-400', gradient: 'from-green-500 to-emerald-500' },
  nice_to_have: { label: 'Nice to Have', icon: Gift, color: 'border-gray-500', bg: 'bg-gray-500/20', text: 'text-gray-400', gradient: 'from-gray-500 to-gray-600' },
};

const priorityColors = {
  must_have: 'border-l-red-500',
  should_have: 'border-l-yellow-500',
  could_have: 'border-l-green-500',
};

export default function MVPChartView({ mvpItems, tasks, projectName }) {
  const [selectedTask, setSelectedTask] = useState(null);

  // Group items by type
  const groupedItems = Object.keys(typeConfig).map(type => ({
    type,
    ...typeConfig[type],
    items: mvpItems.filter(item => item.type === type)
  })).filter(group => group.items.length > 0);

  // Calculate progress for each item based on linked tasks
  const getItemProgress = (itemId) => {
    const linkedTasks = tasks.filter(t => t.map_item_id === itemId);
    if (linkedTasks.length === 0) return { total: 0, done: 0, inProgress: 0, percent: 0 };
    
    const done = linkedTasks.filter(t => t.status === 'done').length;
    const inProgress = linkedTasks.filter(t => t.status === 'in_progress').length;
    const percent = Math.round((done / linkedTasks.length) * 100);
    
    return { total: linkedTasks.length, done, inProgress, percent };
  };

  const getProgressColor = (percent) => {
    if (percent === 100) return 'bg-green-500';
    if (percent > 50) return 'bg-blue-500';
    if (percent > 0) return 'bg-amber-500';
    return 'bg-gray-600';
  };

  const getProgressIcon = (percent) => {
    if (percent === 100) return <CheckCircle2 className="w-3 h-3 text-green-400" />;
    if (percent > 0) return <Clock className="w-3 h-3 text-amber-400" />;
    return <Circle className="w-3 h-3 text-gray-500" />;
  };

  return (
    <div className="p-6 overflow-auto">
      {/* Central MVP Node */}
      <div className="flex flex-col items-center mb-8">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-lg shadow-purple-500/30"
        >
          <span className="text-white font-bold text-lg">{projectName || 'MVP'}</span>
        </motion.div>
        
        {/* Connecting line */}
        <div className="w-0.5 h-8 bg-gradient-to-b from-purple-500 to-gray-700" />
      </div>

      {/* Type Groups */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {groupedItems.map((group, groupIdx) => {
          const Icon = group.icon;
          const groupProgress = group.items.reduce((acc, item) => {
            const prog = getItemProgress(item.id);
            return {
              total: acc.total + prog.total,
              done: acc.done + prog.done
            };
          }, { total: 0, done: 0 });
          const groupPercent = groupProgress.total > 0 
            ? Math.round((groupProgress.done / groupProgress.total) * 100) 
            : 0;

          return (
            <motion.div
              key={group.type}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: groupIdx * 0.1 }}
              className={`relative bg-[#161b22] border-2 ${group.color} rounded-2xl overflow-hidden`}
            >
              {/* Group Header */}
              <div className={`p-4 ${group.bg} border-b border-gray-800`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${group.text}`} />
                    <span className="font-semibold text-white">{group.label}</span>
                    <span className="text-sm text-gray-400">({group.items.length})</span>
                  </div>
                  {groupProgress.total > 0 && (
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${getProgressColor(groupPercent)} transition-all`}
                          style={{ width: `${groupPercent}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-400">{groupPercent}%</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Items */}
              <div className="p-3 space-y-2 max-h-80 overflow-auto">
                {group.items.map((item, itemIdx) => {
                  const progress = getItemProgress(item.id);
                  const linkedTasks = tasks.filter(t => t.map_item_id === item.id);
                  
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: groupIdx * 0.1 + itemIdx * 0.05 }}
                      className={`relative p-3 bg-[#0d1117] rounded-lg border border-gray-800 border-l-4 ${priorityColors[item.priority]} hover:border-gray-700 transition-colors`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            {getProgressIcon(progress.percent)}
                            <span className="text-sm font-medium text-white truncate">{item.title}</span>
                          </div>
                          {item.description && (
                            <p className="text-xs text-gray-500 line-clamp-1 ml-5">{item.description}</p>
                          )}
                        </div>
                        
                        {progress.total > 0 && (
                          <div className="flex flex-col items-end gap-1">
                            <span className={`text-xs font-medium ${progress.percent === 100 ? 'text-green-400' : 'text-gray-400'}`}>
                              {progress.done}/{progress.total}
                            </span>
                            <div className="w-12 h-1 bg-gray-700 rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${getProgressColor(progress.percent)}`}
                                style={{ width: `${progress.percent}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Task Links */}
                      {linkedTasks.length > 0 && (
                        <div className="mt-2 ml-5 flex flex-wrap gap-1.5">
                          {linkedTasks.map(task => (
                            <button
                              key={task.id}
                              onClick={() => setSelectedTask(task)}
                              className={`text-xs px-2 py-1 rounded-md border transition-all cursor-pointer hover:scale-105 ${
                                task.status === 'done' 
                                  ? 'bg-green-500/20 border-green-500/30 text-green-400' 
                                  : task.status === 'in_progress'
                                    ? 'bg-blue-500/20 border-blue-500/30 text-blue-400'
                                    : task.status === 'blocked'
                                      ? 'bg-red-500/20 border-red-500/30 text-red-400'
                                      : 'bg-gray-700/50 border-gray-600 text-gray-300'
                              }`}
                            >
                              {task.category || 'task'}
                            </button>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 border-l-4 border-l-red-500 bg-[#0d1117] rounded" />
          <span className="text-gray-400">Must Have</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 border-l-4 border-l-yellow-500 bg-[#0d1117] rounded" />
          <span className="text-gray-400">Should Have</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 border-l-4 border-l-green-500 bg-[#0d1117] rounded" />
          <span className="text-gray-400">Could Have</span>
        </div>
        <div className="h-4 w-px bg-gray-700" />
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-3 h-3 text-green-400" />
          <span className="text-gray-400">Complete</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-3 h-3 text-amber-400" />
          <span className="text-gray-400">In Progress</span>
        </div>
        <div className="flex items-center gap-2">
          <Circle className="w-3 h-3 text-gray-500" />
          <span className="text-gray-400">Not Started</span>
        </div>
      </div>

      {/* Task Edit Modal */}
      <TaskQuickEditModal
        task={selectedTask}
        isOpen={!!selectedTask}
        onClose={() => setSelectedTask(null)}
      />
    </div>
  );
}