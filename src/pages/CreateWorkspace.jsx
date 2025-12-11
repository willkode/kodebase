import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft } from 'lucide-react';

export default function CreateWorkspace() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');

  const createWorkspace = useMutation({
    mutationFn: async () => {
      const user = await base44.auth.me();
      
      // Create workspace
      const workspace = await base44.entities.Workspace.create({
        name,
        slug,
        plan: 'free'
      });

      // Add current user as owner
      await base44.entities.WorkspaceMember.create({
        workspace_id: workspace.id,
        user_email: user.email,
        role: 'owner'
      });

      return workspace;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['workspace-members']);
      queryClient.invalidateQueries(['workspaces']);
      navigate(createPageUrl('WorkflowApp'));
    }
  });

  const handleNameChange = (value) => {
    setName(value);
    // Auto-generate slug
    setSlug(value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    createWorkspace.mutate();
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] py-12 px-6">
      <div className="max-w-2xl mx-auto">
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
            <CardTitle className="text-white">Create Workspace</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-gray-300">Workspace Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="My Workspace"
                  className="bg-[#0f1116] border-gray-700 text-white placeholder:text-gray-500"
                  required
                />
              </div>

              <div>
                <Label htmlFor="slug" className="text-gray-300">Workspace Slug</Label>
                <Input
                  id="slug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="my-workspace"
                  className="bg-[#0f1116] border-gray-700 text-white placeholder:text-gray-500"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  URL-friendly identifier for your workspace
                </p>
              </div>

              <div className="flex gap-3">
                <Button
                  type="submit"
                  disabled={createWorkspace.isPending || !name || !slug}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  {createWorkspace.isPending ? 'Creating...' : 'Create Workspace'}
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