import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Workflow, Bot, Clock, CheckCircle2, XCircle, Loader } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function WorkflowApp() {
  const [selectedWorkspace, setSelectedWorkspace] = useState(null);

  // Fetch user's workspaces
  const { data: workspaceMembers = [], isLoading: loadingWorkspaces } = useQuery({
    queryKey: ['workspace-members'],
    queryFn: async () => {
      const user = await base44.auth.me();
      return await base44.entities.WorkspaceMember.filter({ user_email: user.email });
    }
  });

  // Fetch workspace details
  const { data: workspaces = [] } = useQuery({
    queryKey: ['workspaces', workspaceMembers],
    queryFn: async () => {
      if (workspaceMembers.length === 0) return [];
      const workspaceIds = workspaceMembers.map(m => m.workspace_id);
      const workspaces = await Promise.all(
        workspaceIds.map(id => base44.entities.Workspace.filter({ id }))
      );
      return workspaces.flat();
    },
    enabled: workspaceMembers.length > 0
  });

  // Auto-select first workspace
  useEffect(() => {
    if (!selectedWorkspace && workspaces.length > 0) {
      setSelectedWorkspace(workspaces[0]);
    }
  }, [workspaces, selectedWorkspace]);

  // Fetch agents for selected workspace
  const { data: agents = [] } = useQuery({
    queryKey: ['agents', selectedWorkspace?.id],
    queryFn: () => base44.entities.Agent.filter({ workspace_id: selectedWorkspace.id }),
    enabled: !!selectedWorkspace
  });

  // Fetch workflows for selected workspace
  const { data: workflows = [] } = useQuery({
    queryKey: ['workflows', selectedWorkspace?.id],
    queryFn: () => base44.entities.Workflow.filter({ workspace_id: selectedWorkspace.id }),
    enabled: !!selectedWorkspace
  });

  // Fetch recent runs
  const { data: recentRuns = [] } = useQuery({
    queryKey: ['recent-runs', selectedWorkspace?.id],
    queryFn: async () => {
      const runs = await base44.entities.WorkflowRun.filter(
        { workspace_id: selectedWorkspace.id },
        '-created_date',
        5
      );
      return runs;
    },
    enabled: !!selectedWorkspace
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case 'failed': return <XCircle className="w-4 h-4 text-red-500" />;
      case 'running': return <Loader className="w-4 h-4 text-blue-500 animate-spin" />;
      default: return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  if (loadingWorkspaces) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader className="w-8 h-8 animate-spin text-purple-600" />
      </div>
    );
  }

  if (workspaces.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle>Welcome to Agent Workflow</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-600">
              You don't have any workspaces yet. Create your first workspace to get started.
            </p>
            <Link to={createPageUrl('CreateWorkspace')}>
              <Button className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Create Workspace
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Agent Workflow</h1>
              <p className="text-sm text-gray-600">Design and manage AI agent workflows</p>
            </div>
            
            {/* Workspace Selector */}
            <div className="flex items-center gap-4">
              <select
                value={selectedWorkspace?.id || ''}
                onChange={(e) => {
                  const ws = workspaces.find(w => w.id === e.target.value);
                  setSelectedWorkspace(ws);
                }}
                className="border border-gray-300 rounded-lg px-4 py-2 bg-white text-sm"
              >
                {workspaces.map(ws => (
                  <option key={ws.id} value={ws.id}>{ws.name}</option>
                ))}
              </select>
              
              <Link to={createPageUrl('CreateWorkspace')}>
                <Button variant="outline" size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  New Workspace
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Link to={createPageUrl('CreateAgent') + `?workspace=${selectedWorkspace?.id}`}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-purple-500">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Bot className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Create Agent</h3>
                    <p className="text-sm text-gray-600">Define a new AI agent persona</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to={createPageUrl('CreateWorkflow') + `?workspace=${selectedWorkspace?.id}`}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-blue-500">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Workflow className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Create Workflow</h3>
                    <p className="text-sm text-gray-600">Build a multi-step workflow</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Dashboard Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Agents */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">Agents</CardTitle>
              <Bot className="w-5 h-5 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 mb-4">{agents.length}</div>
              {agents.length > 0 ? (
                <div className="space-y-2">
                  {agents.slice(0, 3).map(agent => (
                    <Link key={agent.id} to={createPageUrl('AgentDetail') + `?id=${agent.id}`}>
                      <div className="p-2 bg-gray-50 rounded hover:bg-gray-100 transition-colors">
                        <div className="font-medium text-sm text-gray-900">{agent.name}</div>
                        <div className="text-xs text-gray-600 truncate">{agent.description}</div>
                      </div>
                    </Link>
                  ))}
                  {agents.length > 3 && (
                    <Link to={createPageUrl('AgentLibrary') + `?workspace=${selectedWorkspace?.id}`}>
                      <Button variant="link" size="sm" className="w-full">
                        View all {agents.length} agents →
                      </Button>
                    </Link>
                  )}
                </div>
              ) : (
                <p className="text-sm text-gray-600">No agents yet</p>
              )}
            </CardContent>
          </Card>

          {/* Workflows */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">Workflows</CardTitle>
              <Workflow className="w-5 h-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 mb-4">{workflows.length}</div>
              {workflows.length > 0 ? (
                <div className="space-y-2">
                  {workflows.slice(0, 3).map(workflow => (
                    <Link key={workflow.id} to={createPageUrl('WorkflowBuilder') + `?id=${workflow.id}`}>
                      <div className="p-2 bg-gray-50 rounded hover:bg-gray-100 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="font-medium text-sm text-gray-900">{workflow.name}</div>
                          <Badge variant={workflow.status === 'active' ? 'default' : 'secondary'}>
                            {workflow.status}
                          </Badge>
                        </div>
                      </div>
                    </Link>
                  ))}
                  {workflows.length > 3 && (
                    <Link to={createPageUrl('WorkflowList') + `?workspace=${selectedWorkspace?.id}`}>
                      <Button variant="link" size="sm" className="w-full">
                        View all {workflows.length} workflows →
                      </Button>
                    </Link>
                  )}
                </div>
              ) : (
                <p className="text-sm text-gray-600">No workflows yet</p>
              )}
            </CardContent>
          </Card>

          {/* Recent Runs */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">Recent Runs</CardTitle>
              <Clock className="w-5 h-5 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 mb-4">{recentRuns.length}</div>
              {recentRuns.length > 0 ? (
                <div className="space-y-2">
                  {recentRuns.map(run => (
                    <Link key={run.id} to={createPageUrl('RunDebug') + `?id=${run.id}`}>
                      <div className="p-2 bg-gray-50 rounded hover:bg-gray-100 transition-colors">
                        <div className="flex items-center justify-between">
                          {getStatusIcon(run.status)}
                          <span className="text-xs text-gray-600">
                            {new Date(run.created_date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                  <Link to={createPageUrl('RunHistory') + `?workspace=${selectedWorkspace?.id}`}>
                    <Button variant="link" size="sm" className="w-full">
                      View all runs →
                    </Button>
                  </Link>
                </div>
              ) : (
                <p className="text-sm text-gray-600">No runs yet</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}