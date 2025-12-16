import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Wand2, Copy, Check, ChevronDown, ChevronUp, Code, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import toast from "react-hot-toast";

export function RefactoringPanel({ issue, isOpen, onClose }) {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState(null);
  const [expandedSuggestion, setExpandedSuggestion] = useState(0);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const generateSuggestions = async () => {
    setLoading(true);
    try {
      const response = await base44.functions.invoke('generateRefactoringSuggestions', {
        issue_id: issue.id,
        code_snippet: issue.code_snippet,
        file_path: issue.file_path,
        issue_title: issue.title,
        issue_description: issue.description,
        category: issue.category
      });
      setSuggestions(response.data.suggestions);
    } catch (error) {
      toast.error('Failed to generate suggestions');
    } finally {
      setLoading(false);
    }
  };

  const copyCode = (code, index) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
    toast.success('Code copied');
  };

  React.useEffect(() => {
    if (isOpen && !suggestions) {
      generateSuggestions();
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#0d1117] border-gray-800 text-white max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-white flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg">
              <Wand2 className="w-5 h-5 text-white" />
            </div>
            Refactoring Suggestions
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4 space-y-4">
          {/* Original Issue */}
          <div className="p-4 bg-[#161b22] border border-gray-800 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs px-2 py-0.5 rounded ${
                issue.severity === 'critical' ? 'bg-red-500/20 text-red-400' :
                issue.severity === 'major' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-blue-500/20 text-blue-400'
              }`}>
                {issue.severity}
              </span>
              <span className="text-sm text-gray-400">{issue.file_path}</span>
            </div>
            <h4 className="font-medium text-white mb-2">{issue.title}</h4>
            {issue.code_snippet && (
              <pre className="text-xs text-gray-300 bg-[#0d1117] p-3 rounded-lg border border-gray-800 overflow-x-auto">
                <code>{issue.code_snippet}</code>
              </pre>
            )}
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-purple-400 mx-auto mb-4" />
              <p className="text-gray-400">Analyzing code and generating suggestions...</p>
            </div>
          )}

          {/* Suggestions */}
          {suggestions && (
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-gray-300">Suggested Refactoring Options</h4>
              {suggestions.map((suggestion, idx) => (
                <div
                  key={idx}
                  className="bg-[#161b22] border border-gray-800 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedSuggestion(expandedSuggestion === idx ? -1 : idx)}
                    className="w-full p-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-sm font-bold">
                        {idx + 1}
                      </div>
                      <div>
                        <h5 className="font-medium text-white">{suggestion.title}</h5>
                        <p className="text-xs text-gray-400">{suggestion.approach}</p>
                      </div>
                    </div>
                    {expandedSuggestion === idx ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </button>

                  {expandedSuggestion === idx && (
                    <div className="px-4 pb-4 space-y-4">
                      <p className="text-sm text-gray-300">{suggestion.explanation}</p>

                      {suggestion.before && suggestion.after && (
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <Code className="w-4 h-4 text-red-400" />
                              <span className="text-xs text-gray-400">Before</span>
                            </div>
                            <pre className="text-xs text-gray-300 bg-[#0d1117] p-3 rounded-lg border border-red-500/30 overflow-x-auto">
                              <code>{suggestion.before}</code>
                            </pre>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <Code className="w-4 h-4 text-green-400" />
                              <span className="text-xs text-gray-400">After</span>
                            </div>
                            <pre className="text-xs text-gray-300 bg-[#0d1117] p-3 rounded-lg border border-green-500/30 overflow-x-auto">
                              <code>{suggestion.after}</code>
                            </pre>
                          </div>
                        </div>
                      )}

                      {suggestion.refactored_code && (
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <ArrowRight className="w-4 h-4 text-green-400" />
                              <span className="text-xs text-gray-400">Refactored Code</span>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyCode(suggestion.refactored_code, idx)}
                              className="text-gray-400 hover:text-white h-8"
                            >
                              {copiedIndex === idx ? (
                                <Check className="w-4 h-4 text-green-400" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </Button>
                          </div>
                          <pre className="text-xs text-gray-300 bg-[#0d1117] p-3 rounded-lg border border-green-500/30 overflow-x-auto">
                            <code>{suggestion.refactored_code}</code>
                          </pre>
                        </div>
                      )}

                      {suggestion.benefits && (
                        <div className="flex flex-wrap gap-2">
                          {suggestion.benefits.map((benefit, bidx) => (
                            <span key={bidx} className="text-xs px-2 py-1 bg-green-500/10 text-green-400 rounded-lg border border-green-500/20">
                              ✓ {benefit}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Regenerate Button */}
          {suggestions && !loading && (
            <Button
              onClick={generateSuggestions}
              variant="outline"
              className="w-full border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent rounded-xl"
            >
              <Wand2 className="w-4 h-4 mr-2" />
              Regenerate Suggestions
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function DocumentationPanel({ issue, isOpen, onClose }) {
  const [loading, setLoading] = useState(false);
  const [documentation, setDocumentation] = useState(null);
  const [copied, setCopied] = useState(false);

  const generateDocs = async () => {
    setLoading(true);
    try {
      const response = await base44.functions.invoke('generateCodeDocumentation', {
        code_snippet: issue.code_snippet,
        file_path: issue.file_path,
        context: issue.description
      });
      setDocumentation(response.data);
    } catch (error) {
      toast.error('Failed to generate documentation');
    } finally {
      setLoading(false);
    }
  };

  const copyAll = () => {
    if (!documentation) return;
    const text = `${documentation.summary}\n\n${documentation.jsdoc || ''}\n\n${documentation.readme || ''}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success('Documentation copied');
  };

  React.useEffect(() => {
    if (isOpen && !documentation) {
      generateDocs();
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#0d1117] border-gray-800 text-white max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-white flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg">
              <Code className="w-5 h-5 text-white" />
            </div>
            Auto-Generated Documentation
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4 space-y-4">
          {loading && (
            <div className="text-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-cyan-400 mx-auto mb-4" />
              <p className="text-gray-400">Generating documentation...</p>
            </div>
          )}

          {documentation && (
            <>
              <div className="flex justify-end">
                <Button onClick={copyAll} variant="outline" size="sm" className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent">
                  {copied ? <Check className="w-4 h-4 mr-2 text-green-400" /> : <Copy className="w-4 h-4 mr-2" />}
                  Copy All
                </Button>
              </div>

              {/* Summary */}
              <div className="p-4 bg-[#161b22] border border-gray-800 rounded-xl">
                <h4 className="text-sm font-medium text-gray-300 mb-2">Summary</h4>
                <p className="text-gray-100">{documentation.summary}</p>
              </div>

              {/* JSDoc */}
              {documentation.jsdoc && (
                <div className="p-4 bg-[#161b22] border border-gray-800 rounded-xl">
                  <h4 className="text-sm font-medium text-gray-300 mb-2">JSDoc Comments</h4>
                  <pre className="text-xs text-gray-300 bg-[#0d1117] p-3 rounded-lg border border-gray-800 overflow-x-auto">
                    <code>{documentation.jsdoc}</code>
                  </pre>
                </div>
              )}

              {/* README Section */}
              {documentation.readme && (
                <div className="p-4 bg-[#161b22] border border-gray-800 rounded-xl">
                  <h4 className="text-sm font-medium text-gray-300 mb-2">README Section</h4>
                  <div className="prose prose-invert prose-sm max-w-none text-gray-300">
                    <pre className="text-xs bg-[#0d1117] p-3 rounded-lg border border-gray-800 overflow-x-auto whitespace-pre-wrap">
                      {documentation.readme}
                    </pre>
                  </div>
                </div>
              )}

              {/* Usage Examples */}
              {documentation.examples && documentation.examples.length > 0 && (
                <div className="p-4 bg-[#161b22] border border-gray-800 rounded-xl">
                  <h4 className="text-sm font-medium text-gray-300 mb-2">Usage Examples</h4>
                  <div className="space-y-2">
                    {documentation.examples.map((example, idx) => (
                      <pre key={idx} className="text-xs text-gray-300 bg-[#0d1117] p-3 rounded-lg border border-gray-800 overflow-x-auto">
                        <code>{example}</code>
                      </pre>
                    ))}
                  </div>
                </div>
              )}

              <Button
                onClick={generateDocs}
                variant="outline"
                className="w-full border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent rounded-xl"
              >
                <Wand2 className="w-4 h-4 mr-2" />
                Regenerate Documentation
              </Button>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}