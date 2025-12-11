import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft, Workflow } from 'lucide-react';

export default function CreateWorkflow() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const workspaceId = searchParams.get('workspace');

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    use_case: '',
    agent_id: '',
    global_instructions: '',
    status: 'draft'
  });

  // Fetch agents for dropdown
  const { data: agents = [] } = useQuery({
    queryKey: ['agents', workspaceId],
    queryFn: () => base44.entities.Agent.filter({ workspace_id: workspaceId }),
    enabled: !!workspaceId
  });

  const createWorkflow = useMutation({
    mutationFn: async () => {
      return await base44.entities.Workflow.create({
        workspace_id: workspaceId,
        agent_id: formData.agent_id,
        name: formData.name,
        slug: formData.slug,
        description: formData.description,
        use_case: formData.use_case,
        global_instructions: formData.global_instructions,
        status: formData.status,
        version: 1
      });
    },
    onSuccess: (workflow) => {
      queryClient.invalidateQueries(['workflows']);
      navigate(createPageUrl('WorkflowBuilder') + `?id=${workflow.id}`);
    }
  });

  const handleNameChange = (value) => {
    setFormData({
      ...formData,
      name: value,
      slug: value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    createWorkflow.mutate();
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate(createPageUrl('WorkflowApp'))}
          className="mb-6 text-gray-400 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <Card className="bg-[#1a2332] border-gray-800">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center">
                <Workflow className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <CardTitle className="text-white">Create Workflow</CardTitle>
                <p className="text-sm text-gray-400 mt-1">Build a multi-step AI workflow</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {agents.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-400 mb-4">You need to create an agent first before creating a workflow.</p>
                <Button
                  onClick={() => navigate(createPageUrl('CreateAgent') + `?workspace=${workspaceId}`)}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  Create Agent
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="agent" className="text-gray-300">Select Agent *</Label>
                  <Select
                    value={formData.agent_id}
                    onValueChange={(value) => setFormData({ ...formData, agent_id: value })}
                    required
                  >
                    <SelectTrigger className="bg-[#0f1116] border-gray-700 text-white">
                      <SelectValue placeholder="Choose an agent" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1a2332] border-gray-700">
                      {agents.map(agent => (
                        <SelectItem key={agent.id} value={agent.id} className="text-white">
                          {agent.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name" className="text-gray-300">Workflow Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleNameChange(e.target.value)}
                      placeholder="Customer Onboarding Flow"
                      className="bg-[#0f1116] border-gray-700 text-white placeholder:text-gray-500"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="slug" className="text-gray-300">Slug *</Label>
                    <Input
                      id="slug"
                      value={formData.slug}
                      onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                      placeholder="customer-onboarding-flow"
                      className="bg-[#0f1116] border-gray-700 text-white placeholder:text-gray-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description" className="text-gray-300">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Brief description of this workflow"
                    className="bg-[#0f1116] border-gray-700 text-white placeholder:text-gray-500"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="use_case" className="text-gray-300">Primary Use Case</Label>
                  <Textarea
                    id="use_case"
                    value={formData.use_case}
                    onChange={(e) => setFormData({ ...formData, use_case: e.target.value })}
                    placeholder="Automate new customer onboarding, collect information, and set up account"
                    className="bg-[#0f1116] border-gray-700 text-white placeholder:text-gray-500"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="global_instructions" className="text-gray-300">Global Instructions</Label>
                  <Textarea
                    id="global_instructions"
                    value={formData.global_instructions}
                    onChange={(e) => setFormData({ ...formData, global_instructions: e.target.value })}
                    placeholder="Instructions that apply to all steps in this workflow"
                    className="bg-[#0f1116] border-gray-700 text-white placeholder:text-gray-500"
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="status" className="text-gray-300">Initial Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger className="bg-[#0f1116] border-gray-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1a2332] border-gray-700">
                      <SelectItem value="draft" className="text-white">Draft</SelectItem>
                      <SelectItem value="active" className="text-white">Active</SelectItem>
                      <SelectItem value="archived" className="text-white">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-3">
                  <Button
                    type="submit"
                    disabled={createWorkflow.isPending || !formData.name || !formData.slug || !formData.agent_id}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {createWorkflow.isPending ? 'Creating...' : 'Create Workflow'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate(createPageUrl('WorkflowApp'))}
                    className="border-gray-700 text-gray-300 hover:bg-gray-800"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}