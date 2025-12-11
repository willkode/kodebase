import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft, Workflow, Play, Settings, Plus, Loader } from 'lucide-react';

export default function WorkflowBuilder() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const workflowId = searchParams.get('id');

  const { data: workflow, isLoading } = useQuery({
    queryKey: ['workflow', workflowId],
    queryFn: async () => {
      const workflows = await base44.entities.Workflow.filter({ id: workflowId });
      return workflows[0];
    },
    enabled: !!workflowId
  });

  const { data: agent } = useQuery({
    queryKey: ['agent', workflow?.agent_id],
    queryFn: async () => {
      const agents = await base44.entities.Agent.filter({ id: workflow.agent_id });
      return agents[0];
    },
    enabled: !!workflow?.agent_id
  });

  const { data: steps = [] } = useQuery({
    queryKey: ['workflow-steps', workflowId],
    queryFn: () => base44.entities.WorkflowStep.filter({ workflow_id: workflowId }, 'order_index'),
    enabled: !!workflowId
  });

  const { data: edges = [] } = useQuery({
    queryKey: ['workflow-edges', workflowId],
    queryFn: () => base44.entities.WorkflowEdge.filter({ workflow_id: workflowId }),
    enabled: !!workflowId
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <Loader className="w-8 h-8 animate-spin text-blue-400" />
      </div>
    );
  }

  if (!workflow) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <Card className="max-w-md w-full bg-[#1a2332] border-gray-800">
          <CardContent className="p-6 text-center">
            <p className="text-gray-400">Workflow not found</p>
            <Button
              onClick={() => navigate(createPageUrl('WorkflowApp'))}
              className="mt-4 bg-blue-600 hover:bg-blue-700"
            >
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e17]">
      {/* Header */}
      <div className="bg-[#0B0F14] border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => navigate(createPageUrl('WorkflowApp'))}
                className="text-gray-400 hover:text-white"
                size="sm"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600/20 rounded-lg flex items-center justify-center">
                  <Workflow className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">{workflow.name}</h1>
                  <p className="text-sm text-gray-400">
                    {agent?.name || 'Loading agent...'}
                  </p>
                </div>
                <Badge 
                  variant={workflow.status === 'active' ? 'default' : 'secondary'}
                  className={workflow.status === 'active' ? 'bg-green-600' : 'bg-gray-700 text-gray-300'}
                >
                  {workflow.status}
                </Badge>
              </div>
            </div>

            <div className="flex gap-3">
              <Button size="sm" className="bg-gray-800 hover:bg-gray-700 text-white">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                <Play className="w-4 h-4 mr-2" />
                Test Run
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Workflow Info */}
          <Card className="bg-[#1a2332] border-gray-800">
            <CardHeader>
              <CardTitle className="text-white">Workflow Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {workflow.description && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">Description</h4>
                  <p className="text-gray-300 text-sm">{workflow.description}</p>
                </div>
              )}
              {workflow.use_case && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">Use Case</h4>
                  <p className="text-gray-300 text-sm">{workflow.use_case}</p>
                </div>
              )}
              {workflow.global_instructions && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">Global Instructions</h4>
                  <p className="text-gray-300 text-sm">{workflow.global_instructions}</p>
                </div>
              )}
              <div>
                <h4 className="text-sm font-semibold text-gray-400 mb-2">Version</h4>
                <p className="text-gray-300 text-sm">v{workflow.version || 1}</p>
              </div>
            </CardContent>
          </Card>

          {/* Workflow Canvas */}
          <div className="md:col-span-2">
            <Card className="bg-[#1a2332] border-gray-800">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">Workflow Steps</CardTitle>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Step
                </Button>
              </CardHeader>
              <CardContent>
                {steps.length > 0 ? (
                  <div className="space-y-4">
                    {steps.map((step, idx) => (
                      <div
                        key={step.id}
                        className="p-4 bg-[#0f1116] rounded-lg border border-gray-700 hover:border-blue-500 transition-colors cursor-pointer"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <span className="text-blue-400 font-semibold text-sm">{idx + 1}</span>
                            </div>
                            <div>
                              <h4 className="font-semibold text-white">{step.name}</h4>
                              <Badge variant="outline" className="mt-2 border-gray-600 text-gray-400">
                                {step.step_type}
                              </Badge>
                              {step.prompt_template && (
                                <p className="text-sm text-gray-400 mt-2 line-clamp-2">
                                  {step.prompt_template}
                                </p>
                              )}
                            </div>
                          </div>
                          <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                            Edit
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Workflow className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-400 mb-4">No steps added yet</p>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Add First Step
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Edges Info */}
            {edges.length > 0 && (
              <Card className="bg-[#1a2332] border-gray-800 mt-6">
                <CardHeader>
                  <CardTitle className="text-white">Connections ({edges.length})</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {edges.map(edge => (
                      <div key={edge.id} className="text-sm text-gray-400 p-2 bg-[#0f1116] rounded">
                        <Badge variant="outline" className="border-gray-600 text-gray-400">
                          {edge.condition_type}
                        </Badge>
                        {edge.condition_expression && (
                          <span className="ml-2">{edge.condition_expression}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}