import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { X, Code, Sparkles, ListTodo, ExternalLink, Wand2, FileText, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { RefactoringPanel, DocumentationPanel } from "@/components/RefactoringPanel";
import toast from "react-hot-toast";

export function CodeReviewIssueDetail({ issueId, isOpen, onClose }) {
  const [generatedPrompt, setGeneratedPrompt] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showRefactoring, setShowRefactoring] = useState(false);
  const [showDocumentation, setShowDocumentation] = useState(false);
  const [copied, setCopied] = useState(false);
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
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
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
    <>
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#0d1117] border-gray-800 text-white max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-white">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
              <Code className="w-5 h-5 text-white" />
            </div>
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
            <div className="p-5 bg-[#161b22] border border-gray-800 rounded-xl">
              <h3 className="text-lg font-semibold text-white mb-3">{issue.title}</h3>
              <div className="flex flex-wrap gap-2">
                <span className={`text-xs px-2.5 py-1 rounded-lg border font-medium ${severityColors[issue.severity]}`}>
                  {issue.severity}
                </span>
                <span className="text-xs px-2.5 py-1 bg-gray-800 text-gray-300 rounded-lg border border-gray-700">
                  {issue.category}
                </span>
                <span className="text-xs px-2.5 py-1 bg-gray-800 text-gray-300 rounded-lg border border-gray-700">
                  {issue.file_path}
                </span>
                {issue.start_line && (
                  <span className="text-xs px-2.5 py-1 bg-gray-800 text-gray-300 rounded-lg border border-gray-700">
                    Lines {issue.start_line}-{issue.end_line || issue.start_line}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="p-5 bg-[#161b22] border border-gray-800 rounded-xl space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-gray-300 mb-2">Problem</h4>
                <p className="text-sm text-gray-100">{issue.description}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-300 mb-2">Recommendation</h4>
                <p className="text-sm text-green-400">{issue.recommendation}</p>
              </div>
            </div>

            {/* Code Snippet */}
            {issue.code_snippet && (
              <div className="p-5 bg-[#161b22] border border-gray-800 rounded-xl">
                <h4 className="text-sm font-semibold text-gray-300 mb-3">Code</h4>
                <pre className="text-xs text-gray-200 bg-[#0d1117] p-4 rounded-lg border border-gray-800 overflow-x-auto">
                  <code>{issue.code_snippet}</code>
                </pre>
              </div>
            )}

            {/* Primary Actions */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={handleGeneratePrompt}
                disabled={isGenerating}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 h-12 rounded-xl"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                {isGenerating ? 'Generating...' : 'Generate Fix Prompt'}
              </Button>
              {!issue.task_id ? (
                <Button
                  onClick={() => convertToTaskMutation.mutate()}
                  disabled={convertToTaskMutation.isPending}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 h-12 rounded-xl"
                >
                  <ListTodo className="w-4 h-4 mr-2" />
                  {convertToTaskMutation.isPending ? 'Converting...' : 'Convert to Task'}
                </Button>
              ) : (
                <Link to={createPageUrl('TaskBoard') + `?projectId=${issue.project_id}`}>
                  <Button variant="outline" className="w-full border-green-500/50 text-green-400 hover:bg-green-500/10 bg-transparent h-12 rounded-xl">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Task
                  </Button>
                </Link>
              )}
            </div>

            {/* Secondary Actions */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={() => setShowRefactoring(true)}
                variant="outline"
                className="border-amber-500/50 text-amber-400 hover:bg-amber-500/10 bg-transparent h-11 rounded-xl"
              >
                <Wand2 className="w-4 h-4 mr-2" />
                Refactoring Suggestions
              </Button>
              <Button
                onClick={() => setShowDocumentation(true)}
                variant="outline"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 bg-transparent h-11 rounded-xl"
              >
                <FileText className="w-4 h-4 mr-2" />
                Generate Documentation
              </Button>
            </div>

            {/* Generated Prompt */}
            {generatedPrompt && (
              <div className="p-5 bg-[#161b22] border border-gray-800 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-white">Generated Fix Prompt</h4>
                  <Button 
                    size="sm" 
                    onClick={handleCopyPrompt}
                    variant="outline"
                    className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent"
                  >
                    {copied ? <Check className="w-4 h-4 mr-2 text-green-400" /> : <Copy className="w-4 h-4 mr-2" />}
                    {copied ? 'Copied!' : 'Copy Prompt'}
                  </Button>
                </div>
                <Textarea
                  readOnly
                  value={generatedPrompt}
                  className="bg-[#0d1117] border-gray-800 text-gray-200 font-mono text-xs h-64 resize-none rounded-lg"
                />
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>

    {/* Refactoring Panel */}
    {issue && (
      <>
        <RefactoringPanel
          issue={issue}
          isOpen={showRefactoring}
          onClose={() => setShowRefactoring(false)}
        />
        <DocumentationPanel
          issue={issue}
          isOpen={showDocumentation}
          onClose={() => setShowDocumentation(false)}
        />
      </>
    )}
    </>
  );
}