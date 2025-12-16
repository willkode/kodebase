import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { X, Loader, CheckCircle, AlertCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import toast from "react-hot-toast";

export function RefactorTemplateModal({ templateId, onClose, onUpdated }) {
  const [context, setContext] = useState(null);
  const [isLoadingContext, setIsLoadingContext] = useState(false);
  const [contextError, setContextError] = useState(null);

  const [improvement, setImprovement] = useState(null);
  const [isImproving, setIsImproving] = useState(false);
  const [improveError, setImproveError] = useState(null);

  const [isApplying, setIsApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  // Load review context on mount
  useEffect(() => {
    async function loadContext() {
      setIsLoadingContext(true);
      setContextError(null);

      try {
        const response = await base44.functions.invoke('getPromptTemplateReviewContext', {
          template_id: templateId,
          sample_size: 20
        });
        setContext(response.data);
      } catch (err) {
        setContextError(err?.message || "Failed to load template context");
      } finally {
        setIsLoadingContext(false);
      }
    }

    loadContext();
  }, [templateId]);

  async function handleAskAiToImprove() {
    if (!context) return;

    setIsImproving(true);
    setImproveError(null);
    setImprovement(null);
    setApplied(false);

    try {
      const response = await base44.functions.invoke('improvePromptTemplate', {
        template_id: templateId
      });
      setImprovement(response.data);
      toast.success('AI suggestions generated!');
    } catch (err) {
      setImproveError(err?.message || "Failed to get AI improvement");
      toast.error('Failed to generate suggestions');
    } finally {
      setIsImproving(false);
    }
  }

  async function handleApplyNewTemplate() {
    if (!improvement || !context) return;

    setIsApplying(true);

    try {
      await base44.functions.invoke('updatePromptTemplateBody', {
        template_id: context.template.id,
        suggested_template_body: improvement.suggested_template_body
      });
      setApplied(true);
      toast.success('Template updated!');
      if (onUpdated) onUpdated();
    } catch (err) {
      toast.error(err?.message || "Failed to apply template");
    } finally {
      setIsApplying(false);
    }
  }

  const currentTemplateBody = context?.template.template_body || "";
  const improvedBody = improvement?.suggested_template_body || "";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-gray-800 w-full max-w-7xl max-h-[90vh] rounded-xl shadow-2xl flex flex-col border border-gray-700">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <div>
            <h2 className="font-semibold text-lg text-white">
              Refactor Prompt Template
            </h2>
            {context && (
              <p className="text-sm text-gray-400 mt-1">
                {context.template.name}
                {context.template.use_case && ` · ${context.template.use_case}`}
                {context.template.target_tool && ` · ${context.template.target_tool}`}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {/* Context loading / error */}
          {isLoadingContext && (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <Loader className="w-8 h-8 animate-spin mx-auto mb-2 text-purple-400" />
                <p className="text-sm text-gray-400">Loading template context...</p>
              </div>
            </div>
          )}

          {contextError && !isLoadingContext && (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-sm text-red-400">{contextError}</p>
            </div>
          )}

          {context && !isLoadingContext && (
            <div className="flex-1 flex flex-col">
              {/* Top bar: stats + actions */}
              <div className="px-6 py-4 border-b border-gray-700 flex flex-wrap gap-6 items-center justify-between text-sm">
                <div className="flex flex-wrap gap-6">
                  <div>
                    <div className="text-gray-500 text-xs">Total uses</div>
                    <div className="font-semibold text-white">{context.stats.total_uses}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs">Avg rating</div>
                    <div className="font-semibold text-white">
                      {context.stats.avg_rating !== null
                        ? context.stats.avg_rating.toFixed(2)
                        : "—"}
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs">Success rate</div>
                    <div className={`font-semibold ${
                      context.stats.worked_well_ratio >= 0.6 ? 'text-green-400' : 'text-yellow-400'
                    }`}>
                      {(context.stats.worked_well_ratio * 100).toFixed(0)}%
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs">Failure rate</div>
                    <div className="font-semibold text-red-400">
                      {(context.stats.worked_poorly_ratio * 100).toFixed(0)}%
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs">Feedback notes</div>
                    <div className="font-semibold text-white">{context.stats.notes_count}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {improveError && (
                    <span className="text-xs text-red-400">{improveError}</span>
                  )}
                  {applied && (
                    <span className="text-xs text-green-400 flex items-center gap-1">
                      <CheckCircle className="w-4 h-4" />
                      Applied
                    </span>
                  )}
                  <Button
                    onClick={handleAskAiToImprove}
                    disabled={isImproving}
                    size="sm"
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    {isImproving ? (
                      <>
                        <Loader className="w-4 h-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Ask AI
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={handleApplyNewTemplate}
                    disabled={!improvement || isApplying}
                    size="sm"
                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600"
                  >
                    {isApplying ? 'Applying...' : 'Apply'}
                  </Button>
                </div>
              </div>

              {/* Main content: left = current, right = improved */}
              <div className="flex-1 flex overflow-hidden">
                {/* Left: current template + feedback samples */}
                <div className="w-1/2 border-r border-gray-700 flex flex-col">
                  <div className="px-4 py-3 border-b border-gray-700">
                    <span className="text-sm font-semibold text-white">
                      Current Template
                    </span>
                  </div>
                  <div className="flex-1 flex flex-col overflow-hidden">
                    <div className="flex-1 overflow-auto p-4">
                      <Textarea
                        className="w-full h-full bg-gray-900 border-gray-700 font-mono text-xs text-gray-300 resize-none"
                        readOnly
                        value={currentTemplateBody}
                      />
                    </div>
                    <div className="border-t border-gray-700 p-4 text-xs max-h-48 overflow-auto">
                      <div className="font-semibold text-white mb-2">
                        Sample Feedback ({context.samples.length})
                      </div>
                      {context.samples.length === 0 && (
                        <p className="text-gray-500">No feedback yet.</p>
                      )}
                      {context.samples.map((s) => (
                        <div
                          key={s.instance_id}
                          className="mb-3 pb-2 border-b border-gray-700/50 last:border-b-0"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              {s.worked_well === true && (
                                <CheckCircle className="w-3 h-3 text-green-400" />
                              )}
                              {s.worked_well === false && (
                                <AlertCircle className="w-3 h-3 text-red-400" />
                              )}
                              <span className="text-gray-400">
                                {s.model || "unknown"}
                              </span>
                            </div>
                            {s.rating && (
                              <span className="text-yellow-400">★ {s.rating}</span>
                            )}
                          </div>
                          {s.reason && (
                            <div className="text-gray-400 text-xs mb-1">
                              <span className="text-gray-500">Reason:</span> {s.reason}
                            </div>
                          )}
                          {s.notes && (
                            <div className="text-gray-300 text-xs">
                              {s.notes}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: AI suggestions */}
                <div className="w-1/2 flex flex-col">
                  <div className="px-4 py-3 border-b border-gray-700">
                    <span className="text-sm font-semibold text-white">
                      AI Suggestions
                    </span>
                  </div>
                  <div className="flex-1 flex flex-col overflow-hidden">
                    {/* Issues & Improvements */}
                    <div className="p-4 text-xs border-b border-gray-700 max-h-48 overflow-auto">
                      {!improvement && (
                        <p className="text-gray-500">
                          Click "Ask AI" to generate improvement suggestions.
                        </p>
                      )}

                      {improvement && (
                        <div className="space-y-3">
                          {improvement.summary_of_issues.length > 0 && (
                            <div>
                              <div className="font-semibold text-red-400 mb-1">
                                Issues Identified
                              </div>
                              <ul className="list-disc pl-4 space-y-1 text-gray-300">
                                {improvement.summary_of_issues.map((issue, idx) => (
                                  <li key={idx}>{issue}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {improvement.improvements.length > 0 && (
                            <div>
                              <div className="font-semibold text-green-400 mb-1">
                                Improvements
                              </div>
                              <ul className="list-disc pl-4 space-y-1 text-gray-300">
                                {improvement.improvements.map((imp, idx) => (
                                  <li key={idx}>{imp}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {improvement.migration_notes && (
                            <div>
                              <div className="font-semibold text-blue-400 mb-1">
                                Migration Notes
                              </div>
                              <p className="text-gray-300">
                                {improvement.migration_notes}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Improved template body */}
                    <div className="flex-1 overflow-auto p-4">
                      <Textarea
                        className="w-full h-full bg-gray-900 border-gray-700 font-mono text-xs text-gray-300 resize-none"
                        value={improvedBody}
                        readOnly={!improvement}
                        placeholder="Improved template will appear here..."
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-700 flex justify-end">
          {/* No white background buttons - use dark styling */}
          <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-700" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}