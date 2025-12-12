import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { X, Copy, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";

export function TaskDevPromptModal({ taskId, isOpen, onClose }) {
  const [prompt, setPrompt] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen || !taskId) {
      setPrompt(null);
      setError(null);
      setCopied(false);
      return;
    }

    async function load() {
      setIsLoading(true);
      setError(null);
      setPrompt(null);
      setCopied(false);

      try {
        const response = await base44.functions.invoke('createDevPromptForTask', {
          task_id: taskId
        });

        setPrompt(response.data.prompt);
      } catch (error) {
        setError(error.message || 'Failed to generate dev prompt');
      } finally {
        setIsLoading(false);
      }
    }

    load();
  }, [isOpen, taskId]);

  const handleCopy = async () => {
    if (!prompt) return;
    
    try {
      await navigator.clipboard.writeText(prompt.prompt_body);
      setCopied(true);
      toast.success('Prompt copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error('Failed to copy');
    }
  };

  const handleClose = () => {
    setPrompt(null);
    setError(null);
    setCopied(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="bg-gray-900 w-full max-w-4xl max-h-[90vh] rounded-lg shadow-2xl border border-gray-700 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <div>
            <h2 className="text-xl font-bold text-white">Developer Prompt</h2>
            <p className="text-sm text-gray-400 mt-1">
              Ready-to-use prompt for implementing this task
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
        <div className="flex-1 overflow-auto p-6">
          {isLoading && (
            <div className="flex flex-col items-center justify-center h-full gap-3">
              <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
              <p className="text-sm text-gray-400">Generating developer prompt...</p>
            </div>
          )}

          {error && !isLoading && (
            <div className="flex flex-col items-center justify-center h-full gap-3">
              <p className="text-sm text-red-400">{error}</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setError(null);
                  setIsLoading(true);
                  (async () => {
                    try {
                      const response = await base44.functions.invoke('createDevPromptForTask', {
                        task_id: taskId
                      });
                      setPrompt(response.data.prompt);
                    } catch (error) {
                      setError(error.message || 'Failed to generate dev prompt');
                    } finally {
                      setIsLoading(false);
                    }
                  })();
                }}
              >
                Try Again
              </Button>
            </div>
          )}

          {!isLoading && !error && prompt && (
            <div className="space-y-4">
              {/* Action bar */}
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-300">
                  {prompt.title}
                </div>
                <Button
                  onClick={handleCopy}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Prompt
                    </>
                  )}
                </Button>
              </div>

              {/* Prompt body */}
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <pre className="text-sm text-gray-300 font-mono whitespace-pre-wrap break-words">
                  {prompt.prompt_body}
                </pre>
              </div>

              {/* Variables used */}
              <details className="text-xs">
                <summary className="cursor-pointer text-gray-400 hover:text-gray-300">
                  View template variables
                </summary>
                <div className="mt-2 bg-gray-800/50 border border-gray-700 rounded p-3 space-y-1">
                  {Object.entries(prompt.variables_used || {}).map(([key, value]) => (
                    <div key={key} className="grid grid-cols-3 gap-2">
                      <span className="text-gray-500 font-mono">{key}:</span>
                      <span className="col-span-2 text-gray-400">{value || '(empty)'}</span>
                    </div>
                  ))}
                </div>
              </details>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-700 flex items-center justify-between">
          <p className="text-xs text-gray-500">
            💡 Tip: Paste this into Base44 AI or your favorite code assistant
          </p>
          <Button variant="ghost" onClick={handleClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}