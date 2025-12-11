import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft, Bot } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function CreateAgent() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const workspaceId = searchParams.get('workspace');

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    primary_goal: '',
    personality_notes: '',
    tags: '',
    model_preferences: {
      model: 'gpt-4',
      temperature: 0.7,
      max_tokens: 2000
    }
  });

  const createAgent = useMutation({
    mutationFn: async () => {
      const tags = formData.tags.split(',').map(t => t.trim()).filter(Boolean);
      
      return await base44.entities.Agent.create({
        workspace_id: workspaceId,
        name: formData.name,
        slug: formData.slug,
        description: formData.description,
        primary_goal: formData.primary_goal,
        personality_notes: formData.personality_notes,
        tags,
        model_preferences: formData.model_preferences,
        is_template: false
      });
    },
    onSuccess: (agent) => {
      queryClient.invalidateQueries(['agents']);
      navigate(createPageUrl('AgentDetail') + `?id=${agent.id}`);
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
    createAgent.mutate();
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
              <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center">
                <Bot className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <CardTitle className="text-white">Create Agent</CardTitle>
                <p className="text-sm text-gray-400 mt-1">Define a new AI agent persona</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-gray-300">Agent Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="Customer Support Agent"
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
                    placeholder="customer-support-agent"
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
                  placeholder="Brief description of what this agent does"
                  className="bg-[#0f1116] border-gray-700 text-white placeholder:text-gray-500"
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="primary_goal" className="text-gray-300">Primary Goal *</Label>
                <Textarea
                  id="primary_goal"
                  value={formData.primary_goal}
                  onChange={(e) => setFormData({ ...formData, primary_goal: e.target.value })}
                  placeholder="Help customers resolve their issues quickly and professionally"
                  className="bg-[#0f1116] border-gray-700 text-white placeholder:text-gray-500"
                  rows={3}
                  required
                />
              </div>

              <div>
                <Label htmlFor="personality_notes" className="text-gray-300">Personality & Communication Style</Label>
                <Textarea
                  id="personality_notes"
                  value={formData.personality_notes}
                  onChange={(e) => setFormData({ ...formData, personality_notes: e.target.value })}
                  placeholder="Friendly, professional, empathetic. Uses clear language and provides step-by-step guidance."
                  className="bg-[#0f1116] border-gray-700 text-white placeholder:text-gray-500"
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="tags" className="text-gray-300">Tags (comma-separated)</Label>
                <Input
                  id="tags"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="support, customer-service, chatbot"
                  className="bg-[#0f1116] border-gray-700 text-white placeholder:text-gray-500"
                />
              </div>

              <div className="border border-gray-700 rounded-lg p-4 bg-[#0f1116]">
                <h3 className="text-white font-semibold mb-4">Model Preferences</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="model" className="text-gray-300">Model</Label>
                    <Input
                      id="model"
                      value={formData.model_preferences.model}
                      onChange={(e) => setFormData({
                        ...formData,
                        model_preferences: { ...formData.model_preferences, model: e.target.value }
                      })}
                      className="bg-[#1a2332] border-gray-700 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="temperature" className="text-gray-300">Temperature</Label>
                    <Input
                      id="temperature"
                      type="number"
                      step="0.1"
                      min="0"
                      max="2"
                      value={formData.model_preferences.temperature}
                      onChange={(e) => setFormData({
                        ...formData,
                        model_preferences: { ...formData.model_preferences, temperature: parseFloat(e.target.value) }
                      })}
                      className="bg-[#1a2332] border-gray-700 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="max_tokens" className="text-gray-300">Max Tokens</Label>
                    <Input
                      id="max_tokens"
                      type="number"
                      value={formData.model_preferences.max_tokens}
                      onChange={(e) => setFormData({
                        ...formData,
                        model_preferences: { ...formData.model_preferences, max_tokens: parseInt(e.target.value) }
                      })}
                      className="bg-[#1a2332] border-gray-700 text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  type="submit"
                  disabled={createAgent.isPending || !formData.name || !formData.slug || !formData.primary_goal}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  {createAgent.isPending ? 'Creating...' : 'Create Agent'}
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
          </CardContent>
        </Card>
      </div>
    </div>
  );
}