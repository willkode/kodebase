import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { X, Code, Sparkles, ListTodo, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import toast from "react-hot-toast";

export function CodeReviewIssueDetail({ issueId, isOpen, onClose }) {
  const [generatedPrompt, setGeneratedPrompt] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const queryClient = useQueryClient();

  const { data: issue, isLoading } = useQuery({
    queryKey: ['code-review-issue', issueId],
    queryFn: async () => {
      const response = await base44.functions.invoke('listCodeReviewIssues', {
        project_id: '__any__',
        review_run_id: '__any__'
      });
      const issues = response.data.issues;
      return issues.find(i => i.id === issueId);
    },
    enabled: !!issueId && isOpen
  });

  const convertToTaskMutation = useMutation({
    mutationFn: async () => {
      const response = await base44.functions.invoke('convertIssueToTask', {
        issue_id: issueId
      });
      return response.data;
    },
    onSuccess: (data) => {
      toast.success('Converted to task with dev prompt ready');
      queryClient.invalidateQueries(['code-review-issues']);
      queryClient.invalidateQueries(['tasks']);
      onClose();
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Failed to convert issue');
    }
  });

  const handleGeneratePrompt = async () => {
    if (!issue) return;
    
    setIsGenerating(true);
    try {
      // For now, generate a simple fix prompt inline
      // In future, this could call a dedicated endpoint
      const promptText = `# Code Review Issue Fix

**Project Context:**
File: ${issue.file_path}
Lines: ${issue.start_line || '?'}-${issue.end_line || '?'}

**Issue Severity:** ${issue.severity}
**Category:** ${issue.category}

**Problem:**
${issue.description}

**Recommendation:**
${issue.recommendation}

${issue.code_snippet ? `**Current Code:**
\`\`\`
${issue.code_snippet}
\`\`\`
` : ''}

**Task:**
Please fix this issue following the recommendation above. Ensure:
1. The fix addresses the root cause
2. No new issues are introduced
3. Code follows best practices
4. Add tests if applicable

Provide the corrected code with clear comments explaining the changes.`;

      setGeneratedPrompt(promptText);
      toast.success('Fix prompt generated');
    } catch (error) {
      toast.error('Failed to generate prompt');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyPrompt = async () => {
    if (!generatedPrompt) return;
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      toast.success('Copied to clipboard');
    } catch {
      toast.error('Failed to copy');
    }
  };

  if (!isOpen) return null;

  const severityColors = {
    critical: 'text-red-400 bg-red-600/20 border-red-500/30',
    major: 'text-yellow-400 bg-yellow-600/20 border-yellow-500/30',
    minor: 'text-blue-400 bg-blue-600/20 border-blue-500/30'
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Code className="w-5 h-5 text-purple-400" />
            Issue Details
          </DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <div className="text-center py-8 text-gray-400">Loading...</div>
        ) : !issue ? (
          <div className="text-center py-8 text-gray-400">Issue not found</div>
        ) : (
          <div className="flex-1 overflow-auto space-y-4">
            {/* Header */}
            <Card className="bg-gray-900/50 border-gray-700">
              <CardContent className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">{issue.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      <span className={`text-xs px-2 py-1 rounded border ${severityColors[issue.severity]}`}>
                        {issue.severity}
                      </span>
                      <span className="text-xs px-2 py-1 bg-gray-700 rounded">
                        {issue.category}
                      </span>
                      <span className="text-xs px-2 py-1 bg-gray-700 rounded">
                        {issue.file_path}
                      </span>
                      {issue.start_line && (
                        <span className="text-xs px-2 py-1 bg-gray-700 rounded">
                          Lines {issue.start_line}-{issue.end_line || issue.start_line}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card className="bg-gray-900/50 border-gray-700">
              <CardContent className="p-4 space-y-3">
                <div>
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">Problem</h4>
                  <p className="text-sm text-gray-400">{issue.description}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">Recommendation</h4>
                  <p className="text-sm text-green-400">{issue.recommendation}</p>
                </div>
              </CardContent>
            </Card>

            {/* Code Snippet */}
            {issue.code_snippet && (
              <Card className="bg-gray-900/50 border-gray-700">
                <CardContent className="p-4">
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">Code</h4>
                  <pre className="text-xs bg-black/50 p-3 rounded overflow-x-auto">
                    <code>{issue.code_snippet}</code>
                  </pre>
                </CardContent>
              </Card>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                onClick={handleGeneratePrompt}
                disabled={isGenerating}
                className="flex-1 bg-purple-600 hover:bg-purple-700"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                {isGenerating ? 'Generating...' : 'Generate Fix Prompt'}
              </Button>
              {!issue.task_id && (
                <Button
                  onClick={() => convertToTaskMutation.mutate()}
                  disabled={convertToTaskMutation.isPending}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  <ListTodo className="w-4 h-4 mr-2" />
                  {convertToTaskMutation.isPending ? 'Converting...' : 'Convert to Task'}
                </Button>
              )}
              {issue.task_id && (
                <Link to={createPageUrl('TaskBoard') + `?projectId=${issue.project_id}`} className="flex-1">
                  <Button variant="outline" className="w-full border-green-500 text-green-400 bg-gray-800 hover:bg-gray-700">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Task
                  </Button>
                </Link>
              )}
            </div>

            {/* Generated Prompt */}
            {generatedPrompt && (
              <Card className="bg-gray-900/50 border-gray-700">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-gray-300">Generated Fix Prompt</h4>
                    <Button size="sm" onClick={handleCopyPrompt}>
                      Copy Prompt
                    </Button>
                  </div>
                  <Textarea
                    readOnly
                    value={generatedPrompt}
                    className="bg-black/50 border-gray-700 font-mono text-xs h-64 resize-none"
                  />
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}