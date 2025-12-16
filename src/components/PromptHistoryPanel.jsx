import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Copy, Check, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import toast from "react-hot-toast";

export function PromptHistoryPanel({ taskId }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const { data, isLoading, error } = useQuery({
    queryKey: ['prompt-history', taskId],
    queryFn: async () => {
      const response = await base44.functions.invoke('getPromptHistoryForTask', {
        task_id: taskId,
        limit: 50
      });
      return response.data;
    },
    enabled: !!taskId,
  });

  const items = data?.items || [];
  const active = selectedIndex !== null && items.length > 0 ? items[selectedIndex] : null;

  const handleCopy = async () => {
    if (!active) return;
    try {
      await navigator.clipboard.writeText(active.prompt_body);
      setCopied(true);
      toast.success('Copied to clipboard');
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error('Failed to copy');
    }
  };

  if (isLoading) {
    return (
      <div className="text-center py-8 text-gray-400">
        <Clock className="w-6 h-6 mx-auto mb-2 animate-spin" />
        <p className="text-sm">Loading prompt history...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 text-red-400">
        <p className="text-sm">Failed to load prompt history</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        <p className="text-sm">No prompts have been generated for this task yet.</p>
        <p className="text-xs text-gray-500 mt-2">
          Click the <span className="px-1 py-0.5 bg-gray-700 rounded text-xs">{"<>"}</span> button on a task card to generate your first dev prompt.
        </p>
      </div>
    );
  }

  return (
    <div className="flex gap-4 h-[400px]">
      {/* Left: Timeline of prompts */}
      <div className="w-64 overflow-auto space-y-2">
        <div className="text-xs text-gray-400 mb-3">
          {items.length} prompt{items.length === 1 ? '' : 's'} generated
        </div>
        <div className="space-y-2">
          {items.map((item, index) => {
            const isActive = index === selectedIndex;
            const date = new Date(item.created_date);
            const timeAgo = getTimeAgo(date);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className={`w-full text-left p-3 rounded-lg border transition-all ${
                  isActive
                    ? 'bg-purple-600/20 border-purple-500'
                    : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
                }`}
              >
                <div className="text-sm font-medium line-clamp-2 mb-1 text-white">
                  {item.title}
                </div>
                <div className="text-xs text-gray-400 space-y-0.5">
                  {item.model_used && (
                    <div className="flex items-center gap-1">
                      <span className="text-gray-500">Model:</span>
                      <span>{item.model_used}</span>
                    </div>
                  )}
                  {item.agent_name && (
                    <div className="flex items-center gap-1">
                      <span className="text-gray-500">Agent:</span>
                      <span>{item.agent_name}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1 text-gray-500">
                    <Clock className="w-3 h-3" />
                    {timeAgo}
                  </div>
                </div>
                {item.notes && (
                  <div className="text-xs text-gray-400 mt-2 italic line-clamp-1">
                    "{item.notes}"
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Active prompt details */}
      <div className="flex-1 flex flex-col">
        {active && (
          <>
            <Card className="bg-gray-800/50 border-gray-700 mb-3">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1 text-white">{active.title}</h3>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-300">
                      {active.model_used && (
                        <span className="px-2 py-0.5 bg-gray-700 rounded text-gray-200">
                          Model: {active.model_used}
                        </span>
                      )}
                      {active.agent_name && (
                        <span className="px-2 py-0.5 bg-gray-700 rounded text-gray-200">
                          Agent: {active.agent_name}
                        </span>
                      )}
                      <span className="px-2 py-0.5 bg-gray-700 rounded text-gray-200">
                        {new Date(active.created_date).toLocaleString()}
                      </span>
                    </div>
                    {active.notes && (
                      <div className="text-sm text-gray-300 mt-2 italic">
                        Note: {active.notes}
                      </div>
                    )}
                  </div>
                  <Button
                    size="sm"
                    onClick={handleCopy}
                    className="bg-purple-600 hover:bg-purple-700"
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
              </CardContent>
            </Card>

            <Card className="flex-1 bg-gray-800/50 border-gray-700 overflow-hidden">
              <CardContent className="p-4 h-full">
                <Textarea
                  readOnly
                  value={active.prompt_body}
                  className="w-full h-full bg-gray-900 border-gray-700 font-mono text-xs resize-none text-gray-200"
                />
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}

function getTimeAgo(date) {
  const seconds = Math.floor((new Date() - date) / 1000);
  
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  
  return date.toLocaleDateString();
}