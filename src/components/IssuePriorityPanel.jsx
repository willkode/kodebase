import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  Sparkles, ArrowUpDown, AlertTriangle, Zap, Clock, 
  ChevronUp, ChevronDown, RotateCcw, Save, Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import toast from "react-hot-toast";

const businessImpactConfig = {
  critical: { label: 'Critical', color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30' },
  high: { label: 'High', color: 'text-orange-400', bg: 'bg-orange-500/20', border: 'border-orange-500/30' },
  medium: { label: 'Medium', color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' },
  low: { label: 'Low', color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30' }
};

const complexityConfig = {
  simple: { label: 'Simple', color: 'text-green-400', bg: 'bg-green-500/20', icon: '⚡' },
  moderate: { label: 'Moderate', color: 'text-yellow-400', bg: 'bg-yellow-500/20', icon: '⚙️' },
  complex: { label: 'Complex', color: 'text-red-400', bg: 'bg-red-500/20', icon: '🔧' }
};

export function IssuePriorityPanel({ issue, onUpdate }) {
  const [manualPriority, setManualPriority] = useState(issue.manual_priority_override || issue.ai_priority_score || 50);
  const [hasChanges, setHasChanges] = useState(false);
  const queryClient = useQueryClient();

  const updatePriorityMutation = useMutation({
    mutationFn: async (updates) => {
      await base44.entities.CodeReviewIssue.update(issue.id, updates);
    },
    onSuccess: () => {
      toast.success('Priority updated');
      setHasChanges(false);
      queryClient.invalidateQueries(['code-review-issues']);
      queryClient.invalidateQueries(['code-review-issue', issue.id]);
      onUpdate?.();
    },
    onError: () => {
      toast.error('Failed to update priority');
    }
  });

  const handlePriorityChange = (value) => {
    setManualPriority(value[0]);
    setHasChanges(true);
  };

  const handleSave = () => {
    updatePriorityMutation.mutate({ manual_priority_override: manualPriority });
  };

  const handleReset = () => {
    setManualPriority(issue.ai_priority_score || 50);
    setHasChanges(true);
  };

  const effectivePriority = issue.manual_priority_override || issue.ai_priority_score || 50;
  const priorityColor = effectivePriority >= 80 ? 'text-red-400' : effectivePriority >= 60 ? 'text-orange-400' : effectivePriority >= 40 ? 'text-yellow-400' : 'text-blue-400';

  return (
    <div className="p-5 bg-[#161b22] border border-gray-800 rounded-xl space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-400" />
          <h4 className="font-semibold text-white">AI Priority Analysis</h4>
        </div>
        {issue.ai_priority_score && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Info className="w-3.5 h-3.5" />
                  AI Analyzed
                </div>
              </TooltipTrigger>
              <TooltipContent className="bg-[#0d1117] border-gray-700 text-white max-w-xs">
                <p className="text-sm">{issue.ai_priority_reason || 'Priority calculated based on severity, category, and potential impact.'}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>

      {/* Priority Score */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-400">Priority Score</span>
          <div className="flex items-center gap-2">
            <span className={`text-2xl font-bold ${priorityColor}`}>{manualPriority}</span>
            <span className="text-xs text-gray-500">/100</span>
          </div>
        </div>
        <Slider
          value={[manualPriority]}
          onValueChange={handlePriorityChange}
          max={100}
          min={1}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>Low Priority</span>
          <span>High Priority</span>
        </div>
      </div>

      {/* AI Metrics */}
      <div className="grid grid-cols-2 gap-3">
        {/* Business Impact */}
        <div className="p-3 bg-[#0d1117] rounded-lg border border-gray-800">
          <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-2">
            <AlertTriangle className="w-3.5 h-3.5" />
            Business Impact
          </div>
          {issue.business_impact ? (
            <span className={`text-sm font-medium px-2 py-1 rounded ${businessImpactConfig[issue.business_impact]?.bg} ${businessImpactConfig[issue.business_impact]?.color}`}>
              {businessImpactConfig[issue.business_impact]?.label}
            </span>
          ) : (
            <span className="text-sm text-gray-500">Not analyzed</span>
          )}
        </div>

        {/* Fix Complexity */}
        <div className="p-3 bg-[#0d1117] rounded-lg border border-gray-800">
          <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-2">
            <Zap className="w-3.5 h-3.5" />
            Fix Complexity
          </div>
          {issue.fix_complexity ? (
            <span className={`text-sm font-medium ${complexityConfig[issue.fix_complexity]?.color}`}>
              {complexityConfig[issue.fix_complexity]?.icon} {complexityConfig[issue.fix_complexity]?.label}
            </span>
          ) : (
            <span className="text-sm text-gray-500">Not analyzed</span>
          )}
        </div>
      </div>

      {/* Suggested Fix Order */}
      {issue.suggested_fix_order && (
        <div className="p-3 bg-[#0d1117] rounded-lg border border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <ArrowUpDown className="w-3.5 h-3.5" />
              Suggested Fix Order
            </div>
            <span className="text-lg font-bold text-purple-400">#{issue.suggested_fix_order}</span>
          </div>
        </div>
      )}

      {/* Dependencies */}
      {issue.dependencies && issue.dependencies.length > 0 && (
        <div className="p-3 bg-amber-500/10 rounded-lg border border-amber-500/30">
          <div className="flex items-center gap-1.5 text-xs text-amber-400 mb-2">
            <Clock className="w-3.5 h-3.5" />
            Dependencies
          </div>
          <p className="text-sm text-amber-300">
            {issue.dependencies.length} issue{issue.dependencies.length > 1 ? 's' : ''} should be fixed first
          </p>
        </div>
      )}

      {/* AI Reason */}
      {issue.ai_priority_reason && (
        <div className="p-3 bg-[#0d1117] rounded-lg border border-gray-800">
          <div className="text-xs text-gray-500 mb-1">AI Analysis</div>
          <p className="text-sm text-gray-300">{issue.ai_priority_reason}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-2">
        {hasChanges && (
          <>
            <Button
              onClick={handleSave}
              disabled={updatePriorityMutation.isPending}
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Priority
            </Button>
            <Button
              onClick={handleReset}
              variant="outline"
              className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent rounded-lg"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          </>
        )}
      </div>
    </div>
  );
}