import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link, useSearchParams } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft, Sparkles, CheckCircle, AlertCircle, Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import toast from "react-hot-toast";
import NoIndex from "@/components/seo/NoIndex";

export default function TemplateImprovement() {
  const [searchParams] = useSearchParams();
  const templateId = searchParams.get('templateId');

  const [reviewContext, setReviewContext] = useState(null);
  const [suggestions, setSuggestions] = useState(null);
  const [isLoadingContext, setIsLoadingContext] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isApplying, setIsApplying] = useState(false);

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
  });

  // Load template review context
  const loadContext = async () => {
    if (!templateId) return;
    
    setIsLoadingContext(true);
    try {
      const response = await base44.functions.invoke('getPromptTemplateReviewContext', {
        template_id: templateId,
        sample_size: 20
      });
      setReviewContext(response.data);
    } catch (error) {
      toast.error('Failed to load template context');
    } finally {
      setIsLoadingContext(false);
    }
  };

  React.useEffect(() => {
    loadContext();
  }, [templateId]);

  // Generate AI suggestions
  const handleGenerateSuggestions = async () => {
    setIsGenerating(true);
    try {
      const response = await base44.functions.invoke('improvePromptTemplate', {
        template_id: templateId
      });
      setSuggestions(response.data);
      toast.success('AI suggestions generated!');
    } catch (error) {
      toast.error('Failed to generate suggestions');
    } finally {
      setIsGenerating(false);
    }
  };

  // Apply suggested template
  const handleApplySuggestions = async () => {
    if (!suggestions?.suggested_template_body) return;

    setIsApplying(true);
    try {
      await base44.functions.invoke('updatePromptTemplateBody', {
        template_id: templateId,
        suggested_template_body: suggestions.suggested_template_body
      });
      toast.success('Template updated successfully!');
      // Reload context to show new template
      await loadContext();
      setSuggestions(null);
    } catch (error) {
      toast.error('Failed to update template');
    } finally {
      setIsApplying(false);
    }
  };

  if (!templateId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">No template selected</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6">
      <NoIndex />
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link to={createPageUrl('PromptAnalytics')}>
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Analytics
            </Button>
          </Link>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Template Improvement Assistant
          </h1>
          <p className="text-gray-400">AI-powered template refinement based on real user feedback</p>
        </div>

        {isLoadingContext ? (
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-8 text-center">
              <Loader className="w-8 h-8 animate-spin mx-auto mb-2 text-purple-400" />
              <p className="text-gray-400">Loading template context...</p>
            </CardContent>
          </Card>
        ) : reviewContext ? (
          <div className="space-y-6">
            {/* Template Overview */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{reviewContext.template.name}</span>
                  <div className="flex gap-2 text-sm font-normal">
                    <span className="px-2 py-1 bg-blue-600/20 text-blue-400 rounded">
                      {reviewContext.template.target_tool}
                    </span>
                    <span className="px-2 py-1 bg-purple-600/20 text-purple-400 rounded">
                      {reviewContext.template.use_case}
                    </span>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-semibold text-gray-300 mb-2 block">Current Template</label>
                  <Textarea
                    readOnly
                    value={reviewContext.template.template_body}
                    className="bg-gray-900 border-gray-700 font-mono text-xs h-64"
                  />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-700">
                  <div>
                    <div className="text-xs text-gray-400">Total Uses</div>
                    <div className="text-2xl font-bold">{reviewContext.stats.total_uses}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Avg Rating</div>
                    <div className="text-2xl font-bold">
                      {reviewContext.stats.avg_rating !== null 
                        ? reviewContext.stats.avg_rating.toFixed(2) 
                        : '—'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Success Rate</div>
                    <div className={`text-2xl font-bold ${
                      reviewContext.stats.worked_well_ratio >= 0.6 ? 'text-green-400' : 'text-yellow-400'
                    }`}>
                      {(reviewContext.stats.worked_well_ratio * 100).toFixed(0)}%
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Feedback Notes</div>
                    <div className="text-2xl font-bold">{reviewContext.stats.notes_count}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sample Feedback */}
            {reviewContext.samples.length > 0 && (
              <Card className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle>Recent Feedback ({reviewContext.samples.length} samples)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {reviewContext.samples.map((sample) => (
                      <div 
                        key={sample.instance_id} 
                        className="p-3 bg-gray-900/50 rounded border border-gray-700 text-sm"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            {sample.worked_well === true && (
                              <CheckCircle className="w-4 h-4 text-green-400" />
                            )}
                            {sample.worked_well === false && (
                              <AlertCircle className="w-4 h-4 text-red-400" />
                            )}
                            {sample.rating !== null && (
                              <span className="text-yellow-400">★ {sample.rating}</span>
                            )}
                            <span className="text-xs text-gray-500">
                              {new Date(sample.created_at).toLocaleDateString()}
                            </span>
                          </div>
                          {sample.model && (
                            <span className="text-xs text-gray-500">{sample.model}</span>
                          )}
                        </div>
                        {sample.reason && (
                          <div className="text-gray-400 mb-1">
                            <span className="text-gray-500">Reason:</span> {sample.reason}
                          </div>
                        )}
                        {sample.notes && (
                          <div className="text-gray-400">
                            <span className="text-gray-500">Notes:</span> {sample.notes}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Generate Button */}
            {!suggestions && (
              <Button
                onClick={handleGenerateSuggestions}
                disabled={isGenerating}
                className="w-full bg-purple-600 hover:bg-purple-700 py-6 text-lg"
              >
                {isGenerating ? (
                  <>
                    <Loader className="w-5 h-5 mr-2 animate-spin" />
                    Analyzing feedback and generating suggestions...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Generate AI Improvement Suggestions
                  </>
                )}
              </Button>
            )}

            {/* AI Suggestions */}
            {suggestions && (
              <div className="space-y-6">
                {/* Issues */}
                <Card className="bg-red-900/20 border-red-500/30">
                  <CardHeader>
                    <CardTitle className="text-red-400">Issues Identified</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside space-y-1 text-gray-300">
                      {suggestions.summary_of_issues.map((issue, i) => (
                        <li key={i}>{issue}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Improvements */}
                <Card className="bg-green-900/20 border-green-500/30">
                  <CardHeader>
                    <CardTitle className="text-green-400">Improvements Made</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside space-y-1 text-gray-300">
                      {suggestions.improvements.map((improvement, i) => (
                        <li key={i}>{improvement}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Suggested Template */}
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle>Suggested Template</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea
                      readOnly
                      value={suggestions.suggested_template_body}
                      className="bg-gray-900 border-gray-700 font-mono text-xs h-64"
                    />
                    
                    {suggestions.migration_notes && (
                      <div className="p-3 bg-blue-900/20 border border-blue-500/30 rounded text-sm">
                        <div className="font-semibold text-blue-400 mb-1">Migration Notes:</div>
                        <div className="text-gray-300">{suggestions.migration_notes}</div>
                      </div>
                    )}

                    <div className="flex gap-3">
                      <Button
                        onClick={handleApplySuggestions}
                        disabled={isApplying}
                        className="flex-1 bg-green-600 hover:bg-green-700"
                      >
                        {isApplying ? 'Applying...' : 'Apply This Template'}
                      </Button>
                      <Button
                        onClick={() => setSuggestions(null)}
                        variant="outline"
                        className="flex-1"
                      >
                        Discard & Regenerate
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        ) : (
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-8 text-center text-gray-400">
              Failed to load template context
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}