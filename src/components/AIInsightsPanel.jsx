import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Lightbulb, Sparkles, Loader2, RefreshCw, TrendingUp, Users, Zap, Shield, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import toast from "react-hot-toast";

const categoryConfig = {
  feature: { label: 'New Feature', color: 'text-purple-400', bg: 'bg-purple-500/20', border: 'border-purple-500/30', icon: Sparkles },
  improvement: { label: 'Improvement', color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30', icon: TrendingUp },
  monetization: { label: 'Monetization', color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30', icon: Zap },
  ux: { label: 'UX Enhancement', color: 'text-pink-400', bg: 'bg-pink-500/20', border: 'border-pink-500/30', icon: Users },
  technical: { label: 'Technical', color: 'text-cyan-400', bg: 'bg-cyan-500/20', border: 'border-cyan-500/30', icon: Code2 },
  security: { label: 'Security', color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30', icon: Shield },
};

export function AIInsightsPanel({ project, mvpItems, tasks }) {
  const [insights, setInsights] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateInsights = async () => {
    setIsGenerating(true);
    try {
      // Build context from project data
      const features = mvpItems.filter(i => i.type === 'feature').map(i => i.title).join(', ');
      const userFlows = mvpItems.filter(i => i.type === 'user_flow').map(i => i.title).join(', ');
      const problems = mvpItems.filter(i => i.type === 'problem').map(i => `${i.title}: ${i.description || ''}`).join('; ');
      const audience = mvpItems.filter(i => i.type === 'audience').map(i => i.title).join(', ');
      const techReqs = mvpItems.filter(i => i.type === 'technical_requirement').map(i => i.title).join(', ');
      
      const completedTasks = tasks.filter(t => t.status === 'done').length;
      const totalTasks = tasks.length;
      const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `You are an expert product advisor and startup consultant. Analyze this MVP project and provide actionable insights and expansion recommendations.

PROJECT DETAILS:
Name: ${project.name}
Description: ${project.description || 'Not provided'}
Stage: ${project.stage}
Progress: ${progress}% complete (${completedTasks}/${totalTasks} tasks done)

CURRENT MVP SCOPE:
- Problems being solved: ${problems || 'Not defined'}
- Target audience: ${audience || 'Not defined'}
- Planned features: ${features || 'Not defined'}
- User flows: ${userFlows || 'Not defined'}
- Technical requirements: ${techReqs || 'Not defined'}

Provide:
1. A brief analysis of the current MVP scope (strengths, potential gaps)
2. Key insights about the project's direction
3. 5-7 specific recommendations for features, improvements, or functions to expand the idea
4. Consider monetization opportunities, user engagement features, and technical improvements

Be specific and actionable. Focus on what would genuinely enhance this particular product.`,
        response_json_schema: {
          type: "object",
          properties: {
            summary: {
              type: "string",
              description: "Brief analysis of the MVP (2-3 sentences)"
            },
            strengths: {
              type: "array",
              items: { type: "string" },
              description: "Key strengths of the current plan"
            },
            gaps: {
              type: "array",
              items: { type: "string" },
              description: "Potential gaps or areas to consider"
            },
            recommendations: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  category: { 
                    type: "string",
                    enum: ["feature", "improvement", "monetization", "ux", "technical", "security"]
                  },
                  priority: {
                    type: "string",
                    enum: ["high", "medium", "low"]
                  },
                  description: { type: "string" },
                  implementation_hint: { type: "string" }
                },
                required: ["title", "category", "priority", "description"]
              }
            },
            next_steps: {
              type: "array",
              items: { type: "string" },
              description: "Recommended next steps for the project"
            }
          },
          required: ["summary", "recommendations"]
        }
      });

      setInsights(result);
      toast.success('Insights generated!');
    } catch (error) {
      console.error('Error generating insights:', error);
      toast.error('Failed to generate insights');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Card className="bg-[#161b22] border-gray-800">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/20 rounded-lg">
              <Lightbulb className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">AI Insights & Recommendations</h3>
              <p className="text-sm text-gray-500">Get AI-powered suggestions to expand your MVP</p>
            </div>
          </div>
          <Button
            onClick={generateInsights}
            disabled={isGenerating}
            size="sm"
            className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white rounded-lg"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : insights ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Insights
              </>
            )}
          </Button>
        </div>

        {isGenerating && (
          <div className="p-6 bg-[#0d1117] rounded-xl border border-amber-500/30">
            <div className="flex items-center gap-3 mb-4">
              <Loader2 className="w-5 h-5 text-amber-400 animate-spin" />
              <span className="text-white font-medium">Analyzing your MVP...</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full animate-pulse" style={{ width: '60%' }} />
            </div>
            <p className="text-xs text-gray-400 mt-3">AI is reviewing your project scope, features, and identifying opportunities</p>
          </div>
        )}

        {!isGenerating && !insights && (
          <div className="text-center py-8">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center">
              <Lightbulb className="w-7 h-7 text-amber-400" />
            </div>
            <p className="text-gray-300 mb-2">Get AI-powered insights for your MVP</p>
            <p className="text-sm text-gray-500">Click "Generate Insights" to receive recommendations</p>
          </div>
        )}

        {insights && !isGenerating && (
          <div className="space-y-6">
            {/* Summary */}
            <div className="p-4 bg-[#0d1117] rounded-xl border border-gray-800">
              <p className="text-gray-300">{insights.summary}</p>
            </div>

            {/* Strengths & Gaps */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {insights.strengths?.length > 0 && (
                <div className="p-4 bg-green-500/5 rounded-xl border border-green-500/20">
                  <h4 className="text-sm font-semibold text-green-400 mb-3">Strengths</h4>
                  <ul className="space-y-2">
                    {insights.strengths.map((strength, idx) => (
                      <li key={idx} className="text-sm text-gray-300 flex items-start gap-2">
                        <span className="text-green-400 mt-0.5">✓</span>
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {insights.gaps?.length > 0 && (
                <div className="p-4 bg-yellow-500/5 rounded-xl border border-yellow-500/20">
                  <h4 className="text-sm font-semibold text-yellow-400 mb-3">Areas to Consider</h4>
                  <ul className="space-y-2">
                    {insights.gaps.map((gap, idx) => (
                      <li key={idx} className="text-sm text-gray-300 flex items-start gap-2">
                        <span className="text-yellow-400 mt-0.5">!</span>
                        {gap}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Recommendations */}
            {insights.recommendations?.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-white mb-4">Expansion Recommendations</h4>
                <div className="space-y-3">
                  {insights.recommendations.map((rec, idx) => {
                    const config = categoryConfig[rec.category] || categoryConfig.feature;
                    const Icon = config.icon;
                    
                    return (
                      <div 
                        key={idx}
                        className={`p-4 bg-[#0d1117] rounded-xl border ${config.border} hover:border-opacity-60 transition-colors`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`p-2 ${config.bg} rounded-lg flex-shrink-0`}>
                            <Icon className={`w-4 h-4 ${config.color}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <h5 className="font-medium text-white">{rec.title}</h5>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${config.bg} ${config.color}`}>
                                {config.label}
                              </span>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                rec.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                                rec.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                'bg-gray-500/20 text-gray-400'
                              }`}>
                                {rec.priority}
                              </span>
                            </div>
                            <p className="text-sm text-gray-400 mb-2">{rec.description}</p>
                            {rec.implementation_hint && (
                              <p className="text-xs text-gray-500 italic">💡 {rec.implementation_hint}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Next Steps */}
            {insights.next_steps?.length > 0 && (
              <div className="p-4 bg-purple-500/5 rounded-xl border border-purple-500/20">
                <h4 className="text-sm font-semibold text-purple-400 mb-3">Recommended Next Steps</h4>
                <ol className="space-y-2">
                  {insights.next_steps.map((step, idx) => (
                    <li key={idx} className="text-sm text-gray-300 flex items-start gap-2">
                      <span className="text-purple-400 font-medium">{idx + 1}.</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}