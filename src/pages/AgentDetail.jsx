import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft, Bot, Edit, Workflow, Loader } from 'lucide-react';

export default function AgentDetail() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const agentId = searchParams.get('id');

  const { data: agent, isLoading } = useQuery({
    queryKey: ['agent', agentId],
    queryFn: async () => {
      const agents = await base44.entities.Agent.filter({ id: agentId });
      return agents[0];
    },
    enabled: !!agentId
  });

  const { data: workflows = [] } = useQuery({
    queryKey: ['agent-workflows', agentId],
    queryFn: () => base44.entities.Workflow.filter({ agent_id: agentId }),
    enabled: !!agentId
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <Loader className="w-8 h-8 animate-spin text-purple-400" />
      </div>
    );
  }

  if (!agent) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <Card className="max-w-md w-full bg-[#1a2332] border-gray-800">
          <CardContent className="p-6 text-center">
            <p className="text-gray-400">Agent not found</p>
            <Button
              onClick={() => navigate(createPageUrl('WorkflowApp'))}
              className="mt-4 bg-purple-600 hover:bg-purple-700"
            >
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e17] py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate(createPageUrl('WorkflowApp'))}
          className="mb-6 text-gray-400 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        {/* Agent Header */}
        <Card className="bg-[#1a2332] border-gray-800 mb-6">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-purple-600/20 rounded-lg flex items-center justify-center">
                  <Bot className="w-8 h-8 text-purple-400" />
                </div>
                <div>
                  <CardTitle className="text-2xl text-white">{agent.name}</CardTitle>
                  <p className="text-sm text-gray-400 mt-1">{agent.slug}</p>
                  {agent.tags && agent.tags.length > 0 && (
                    <div className="flex gap-2 mt-3">
                      {agent.tags.map((tag, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-purple-600/20 text-purple-300 border-purple-500/30">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Edit className="w-4 h-4 mr-2" />
                Edit Agent
              </Button>
            </div>
          </CardHeader>
        </Card>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Description & Goal */}
          <Card className="bg-[#1a2332] border-gray-800">
            <CardHeader>
              <CardTitle className="text-white">Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {agent.description && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">Description</h4>
                  <p className="text-gray-300">{agent.description}</p>
                </div>
              )}
              {agent.primary_goal && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">Primary Goal</h4>
                  <p className="text-gray-300">{agent.primary_goal}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Personality & Model */}
          <Card className="bg-[#1a2332] border-gray-800">
            <CardHeader>
              <CardTitle className="text-white">Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {agent.personality_notes && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">Personality</h4>
                  <p className="text-gray-300">{agent.personality_notes}</p>
                </div>
              )}
              {agent.model_preferences && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">Model Preferences</h4>
                  <div className="bg-[#0f1116] rounded-lg p-3 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Model:</span>
                      <span className="text-gray-300">{agent.model_preferences.model}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Temperature:</span>
                      <span className="text-gray-300">{agent.model_preferences.temperature}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Max Tokens:</span>
                      <span className="text-gray-300">{agent.model_preferences.max_tokens}</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Workflows */}
        <Card className="bg-[#1a2332] border-gray-800">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-white">Associated Workflows</CardTitle>
            <Button
              onClick={() => navigate(createPageUrl('CreateWorkflow') + `?workspace=${agent.workspace_id}`)}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Workflow className="w-4 h-4 mr-2" />
              New Workflow
            </Button>
          </CardHeader>
          <CardContent>
            {workflows.length > 0 ? (
              <div className="space-y-3">
                {workflows.map(workflow => (
                  <div
                    key={workflow.id}
                    onClick={() => navigate(createPageUrl('WorkflowBuilder') + `?id=${workflow.id}`)}
                    className="p-4 bg-[#0f1116] rounded-lg hover:bg-[#1a1e2d] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-white">{workflow.name}</h4>
                        {workflow.description && (
                          <p className="text-sm text-gray-400 mt-1">{workflow.description}</p>
                        )}
                      </div>
                      <Badge 
                        variant={workflow.status === 'active' ? 'default' : 'secondary'}
                        className={workflow.status === 'active' ? 'bg-green-600' : 'bg-gray-700 text-gray-300'}
                      >
                        {workflow.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-400 mb-4">No workflows created yet</p>
                <Button
                  onClick={() => navigate(createPageUrl('CreateWorkflow') + `?workspace=${agent.workspace_id}`)}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Create First Workflow
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}