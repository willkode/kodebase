import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";

export function TaskGenerationPreviewModal({ projectId, isOpen, onClose, onTasksCreated }) {
  const [previewTasks, setPreviewTasks] = useState([]);
  const [selected, setSelected] = useState([]);
  const [isLoadingPreview, setIsLoadingPreview] = useState(false);
  const [previewError, setPreviewError] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  // Load preview when modal opens
  useEffect(() => {
    if (!isOpen) return;

    async function loadPreview() {
      setIsLoadingPreview(true);
      setPreviewError(null);
      setPreviewTasks([]);
      setSelected([]);

      try {
        const response = await base44.functions.invoke('generateTasks', {
          project_id: projectId,
          mode: 'preview'
        });

        const tasks = response.data.tasks || [];
        setPreviewTasks(tasks);
        setSelected(tasks.map(() => true)); // All selected by default
      } catch (error) {
        setPreviewError(error.message || 'Failed to generate task preview');
      } finally {
        setIsLoadingPreview(false);
      }
    }

    loadPreview();
  }, [isOpen, projectId]);

  const toggleSelected = (index) => {
    setSelected(prev => prev.map((v, i) => i === index ? !v : v));
  };

  const updateTask = (index, patch) => {
    setPreviewTasks(prev => prev.map((t, i) => i === index ? { ...t, ...patch } : t));
  };

  const handleCreateSelected = async () => {
    setIsCreating(true);

    try {
      const tasksToCreate = previewTasks.filter((_, idx) => selected[idx]);

      if (tasksToCreate.length === 0) {
        toast.error('Please select at least one task to create');
        setIsCreating(false);
        return;
      }

      await base44.functions.invoke('createMvpTasksFromSpecs', {
        project_id: projectId,
        tasks: tasksToCreate
      });

      toast.success(`Created ${tasksToCreate.length} tasks!`);
      if (onTasksCreated) onTasksCreated();
      onClose();
    } catch (error) {
      toast.error('Failed to create tasks: ' + error.message);
    } finally {
      setIsCreating(false);
    }
  };

  const handleClose = () => {
    setPreviewTasks([]);
    setSelected([]);
    setPreviewError(null);
    onClose();
  };

  if (!isOpen) return null;

  const selectedCount = selected.filter(Boolean).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="bg-gray-900 w-full max-w-6xl max-h-[90vh] rounded-lg shadow-2xl border border-gray-700 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <div>
            <h2 className="text-xl font-bold text-white">Task Generation Preview</h2>
            <p className="text-sm text-gray-400 mt-1">
              Review, edit, and select which tasks to create for this MVP
            </p>
          </div>
          <button
            type="button"
            className="text-gray-400 hover:text-white transition-colors"
            onClick={handleClose}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {isLoadingPreview && (
            <div className="flex-1 flex flex-col items-center justify-center gap-3">
              <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
              <p className="text-sm text-gray-400">Generating tasks from the MVP map...</p>
            </div>
          )}

          {previewError && !isLoadingPreview && (
            <div className="flex-1 flex flex-col items-center justify-center px-4 text-center gap-3">
              <p className="text-sm text-red-400">{previewError}</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setPreviewError(null);
                  setIsLoadingPreview(true);
                  (async () => {
                    try {
                      const response = await base44.functions.invoke('generateTasks', {
                        project_id: projectId,
                        mode: 'preview'
                      });
                      const tasks = response.data.tasks || [];
                      setPreviewTasks(tasks);
                      setSelected(tasks.map(() => true));
                    } catch (error) {
                      setPreviewError(error.message || 'Failed to generate task preview');
                    } finally {
                      setIsLoadingPreview(false);
                    }
                  })();
                }}
              >
                Try Again
              </Button>
            </div>
          )}

          {!isLoadingPreview && !previewError && previewTasks.length === 0 && (
            <div className="flex-1 flex items-center justify-center px-4 text-center">
              <p className="text-sm text-gray-400 max-w-md">
                No tasks were generated from the current MVP map. Try adding more detailed map items first.
              </p>
            </div>
          )}

          {!isLoadingPreview && !previewError && previewTasks.length > 0 && (
            <>
              {/* Summary bar */}
              <div className="px-6 py-3 bg-gray-800/50 border-b border-gray-700 flex items-center justify-between">
                <div className="text-sm text-gray-300">
                  {previewTasks.length} tasks proposed · <span className="font-semibold text-white">{selectedCount} selected</span> for creation
                </div>
                <Button
                  onClick={handleCreateSelected}
                  disabled={isCreating || selectedCount === 0}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  {isCreating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    `Create ${selectedCount} Selected`
                  )}
                </Button>
              </div>

              {/* Task list */}
              <div className="flex-1 overflow-auto px-6 py-4">
                <div className="space-y-3">
                  {previewTasks.map((task, index) => (
                    <div
                      key={index}
                      className={`border rounded-lg p-4 transition-all ${
                        selected[index]
                          ? 'bg-gray-800 border-gray-600'
                          : 'bg-gray-800/30 border-gray-700 opacity-60'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={selected[index] ?? false}
                          onChange={() => toggleSelected(index)}
                          className="mt-1 w-4 h-4 rounded border-gray-600 bg-gray-700 text-purple-600 focus:ring-purple-500"
                        />
                        
                        <div className="flex-1 space-y-3">
                          {/* Title and controls */}
                          <div className="flex items-start gap-3">
                            <input
                              className="flex-1 bg-transparent border-b border-gray-600 focus:border-purple-500 outline-none text-white font-semibold px-2 py-1"
                              value={task.title}
                              onChange={(e) => updateTask(index, { title: e.target.value })}
                              placeholder="Task title"
                            />
                            <div className="flex items-center gap-2 flex-shrink-0">
                              <select
                                className="bg-gray-700 border border-gray-600 rounded px-2 py-1 text-xs text-white"
                                value={task.category}
                                onChange={(e) => updateTask(index, { category: e.target.value })}
                              >
                                <option value="spec">Spec</option>
                                <option value="ui">UI</option>
                                <option value="logic">Logic</option>
                                <option value="data">Data</option>
                                <option value="integration">Integration</option>
                                <option value="qa">QA</option>
                                <option value="other">Other</option>
                              </select>
                              <select
                                className="bg-gray-700 border border-gray-600 rounded px-2 py-1 text-xs text-white"
                                value={task.priority}
                                onChange={(e) => updateTask(index, { priority: e.target.value })}
                              >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                              </select>
                              <span className="text-xs text-gray-500">#{task.order_index}</span>
                            </div>
                          </div>

                          {/* Description */}
                          <textarea
                            className="w-full bg-gray-900/50 border border-gray-700 rounded px-3 py-2 text-sm text-gray-300 focus:border-purple-500 outline-none resize-none"
                            rows={3}
                            value={task.description}
                            onChange={(e) => updateTask(index, { description: e.target.value })}
                            placeholder="Task description"
                          />

                          {/* Metadata */}
                          <div className="flex items-center text-xs text-gray-500">
                            {task.map_item_id ? (
                              <span>Map item: {task.map_item_id.slice(0, 8)}...</span>
                            ) : (
                              <span>Cross-cutting task</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-700 flex justify-end">
          <Button variant="ghost" onClick={handleClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}