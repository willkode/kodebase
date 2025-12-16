import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { X, Code, Sparkles, ListTodo, ExternalLink, Wand2, FileText, Copy, Check, User, Calendar, Clock, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { RefactoringPanel, DocumentationPanel } from "@/components/RefactoringPanel";
import { IssuePriorityPanel } from "@/components/IssuePriorityPanel";
import toast from "react-hot-toast";

const statusConfig = {
  open: { label: 'Open', color: 'text-gray-400', bg: 'bg-gray-600/20', border: 'border-gray-500/30', icon: Clock },
  in_progress: { label: 'In Progress', color: 'text-blue-400', bg: 'bg-blue-600/20', border: 'border-blue-500/30', icon: Clock },
  resolved: { label: 'Resolved', color: 'text-green-400', bg: 'bg-green-600/20', border: 'border-green-500/30', icon: CheckCircle2 },
  wont_fix: { label: "Won't Fix", color: 'text-orange-400', bg: 'bg-orange-600/20', border: 'border-orange-500/30', icon: XCircle }
};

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
      const issues = await base44.entities.CodeReviewIssue.filter({ id: issueId });
      return issues[0] || null;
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

  const updateIssueMutation = useMutation({
    mutationFn: async (updates) => {
      await base44.entities.CodeReviewIssue.update(issueId, updates);
    },
    onSuccess: () => {
      toast.success('Issue updated');
      queryClient.invalidateQueries(['code-review-issue', issueId]);
      queryClient.invalidateQueries(['code-review-issues']);
    },
    onError: () => {
      toast.error('Failed to update issue');
    }
  });

  const handleStatusChange = (newStatus) => {
    const updates = { status: newStatus };
    if (newStatus === 'resolved') {
      updates.resolved_at = new Date().toISOString();
    }
    updateIssueMutation.mutate(updates);
  };

  const handleAssigneeChange = (email) => {
    updateIssueMutation.mutate({ assigned_to: email || null });
  };

  const handleDueDateChange = (date) => {
    updateIssueMutation.mutate({ due_date: date || null });
  };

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

            {/* Status, Assignment & Due Date */}
            <div className="p-5 bg-[#161b22] border border-gray-800 rounded-xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Status */}
                <div>
                  <label className="text-xs text-gray-500 mb-2 block">Status</label>
                  <Select value={issue.status || 'open'} onValueChange={handleStatusChange}>
                    <SelectTrigger className={`bg-[#0d1117] border-gray-700 h-10 rounded-lg ${statusConfig[issue.status]?.color || 'text-gray-400'}`}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#161b22] border-gray-700">
                      <SelectItem value="open" className="text-gray-300">Open</SelectItem>
                      <SelectItem value="in_progress" className="text-blue-400">In Progress</SelectItem>
                      <SelectItem value="resolved" className="text-green-400">Resolved</SelectItem>
                      <SelectItem value="wont_fix" className="text-orange-400">Won't Fix</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Assigned To */}
                <div>
                  <label className="text-xs text-gray-500 mb-2 block">Assigned To</label>
                  <Input
                    type="email"
                    placeholder="email@example.com"
                    value={issue.assigned_to || ''}
                    onChange={(e) => handleAssigneeChange(e.target.value)}
                    className="bg-[#0d1117] border-gray-700 h-10 rounded-lg text-white placeholder-gray-500"
                  />
                </div>

                {/* Due Date */}
                <div>
                  <label className="text-xs text-gray-500 mb-2 block">Due Date</label>
                  <Input
                    type="date"
                    value={issue.due_date || ''}
                    onChange={(e) => handleDueDateChange(e.target.value)}
                    className="bg-[#0d1117] border-gray-700 h-10 rounded-lg text-white"
                  />
                </div>
              </div>

              {issue.resolved_at && (
                <div className="mt-3 pt-3 border-t border-gray-800">
                  <span className="text-xs text-green-400">
                    ✓ Resolved on {new Date(issue.resolved_at).toLocaleString()}
                  </span>
                </div>
              )}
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

            {/* AI Priority Panel */}
            <IssuePriorityPanel issue={issue} />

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