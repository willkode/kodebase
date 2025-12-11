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
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate(createPageUrl('WorkflowApp'))}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <Card>
          <CardHeader>
            <CardTitle>Create Workspace</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">Workspace Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="My Workspace"
                  required
                />
              </div>

              <div>
                <Label htmlFor="slug">Workspace Slug</Label>
                <Input
                  id="slug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="my-workspace"
                  required
                />
                <p className="text-xs text-gray-600 mt-1">
                  URL-friendly identifier for your workspace
                </p>
              </div>

              <div className="flex gap-3">
                <Button
                  type="submit"
                  disabled={createWorkspace.isPending || !name || !slug}
                >
                  {createWorkspace.isPending ? 'Creating...' : 'Create Workspace'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate(createPageUrl('WorkflowApp'))}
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