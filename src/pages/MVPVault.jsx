import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Plus, Search, Copy, Map, CheckSquare, Sparkles, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MvpStageFunnel } from "@/components/MvpStageFunnel";
import toast from "react-hot-toast";

export default function MVPVault() {
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("all");

  const stageConfig = {
    idea: { label: 'Idea', color: 'bg-gray-600/20 text-gray-400', icon: '💡' },
    mapped: { label: 'Mapped', color: 'bg-blue-600/20 text-blue-400', icon: '🗺️' },
    tasks_generated: { label: 'Tasks Ready', color: 'bg-cyan-600/20 text-cyan-400', icon: '📋' },
    in_progress: { label: 'In Progress', color: 'bg-purple-600/20 text-purple-400', icon: '🚀' },
    launched: { label: 'Launched', color: 'bg-green-600/20 text-green-400', icon: '🎉' },
    archived: { label: 'Archived', color: 'bg-gray-700/20 text-gray-500', icon: '📦' },
  };
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [newMvpName, setNewMvpName] = useState("");
  const [newMvpDescription, setNewMvpDescription] = useState("");
  const [duplicatingId, setDuplicatingId] = useState(null);

  const queryClient = useQueryClient();

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
  });

  const { data: vaultData, isLoading } = useQuery({
    queryKey: ['mvp-vault', user?.workspace_id, search, stageFilter],
    queryFn: async () => {
      const response = await base44.functions.invoke('getMvpVault', {
        workspace_id: user.workspace_id,
        search: search || undefined,
        stage: stageFilter !== 'all' ? stageFilter : undefined,
      });
      return response.data;
    },
    enabled: !!user?.workspace_id,
  });

  const mvps = vaultData?.mvps || [];

  const handleCreateMvp = async () => {
    if (!newMvpName.trim()) {
      toast.error('Please enter a name');
      return;
    }

    // Check if user has workspace_id, if not create one
    let workspaceId = user?.workspace_id;
    
    if (!workspaceId) {
      try {
        // Create a default workspace for the user
        const workspace = await base44.entities.Workspace.create({
          name: 'My Workspace',
          owner_id: user.id,
        });
        workspaceId = workspace.id;
        
        // Update user with workspace_id
        await base44.auth.updateMe({ workspace_id: workspaceId });
        queryClient.invalidateQueries(['user']);
      } catch (error) {
        console.error('Failed to create workspace:', error);
        toast.error('Failed to create workspace');
        return;
      }
    }

    try {
      const newProject = await base44.entities.Project.create({
        workspace_id: workspaceId,
        name: newMvpName,
        description: newMvpDescription || null,
        status: 'planning',
        app_type: 'web',
        target_platform: 'base44',
        kind: 'mvp',
        stage: 'idea',
      });

      toast.success('MVP created!');
      setCreateDialogOpen(false);
      setNewMvpName('');
      setNewMvpDescription('');
      queryClient.invalidateQueries(['mvp-vault']);
    } catch (error) {
      console.error('Failed to create MVP:', error);
      toast.error('Failed to create MVP');
    }
  };

  const handleDuplicate = async (mvpId, mvpName) => {
    setDuplicatingId(mvpId);
    try {
      const response = await base44.functions.invoke('duplicateMvpProject', {
        source_project_id: mvpId,
        workspace_id: user.workspace_id,
        new_name: `${mvpName} (copy)`,
        include_tasks: false,
      });
      
      toast.success(`Duplicated! ${response.data.copied_map_item_count} map items copied.`);
      queryClient.invalidateQueries(['mvp-vault']);
    } catch (error) {
      toast.error('Failed to duplicate MVP');
    } finally {
      setDuplicatingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">MVP Vault</h1>
          <p className="text-gray-400">Manage all your MVP blueprints in one place</p>
        </div>

        {/* Funnel */}
        {user?.workspace_id && (
          <div className="mb-8">
            <MvpStageFunnel 
              workspaceId={user.workspace_id} 
              stageFilter={stageFilter}
              onStageClick={setStageFilter}
            />
          </div>
        )}

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <Button 
            onClick={() => setCreateDialogOpen(true)}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            New MVP
          </Button>

          <div className="flex-1 min-w-[300px] relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
            <Input
              placeholder="Search MVPs by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-gray-800 border-gray-700"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <Select value={stageFilter} onValueChange={setStageFilter}>
              <SelectTrigger className="w-40 bg-gray-800 border-gray-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="all">All Stages</SelectItem>
                <SelectItem value="idea">💡 Idea</SelectItem>
                <SelectItem value="mapped">🗺️ Mapped</SelectItem>
                <SelectItem value="tasks_generated">📋 Tasks Ready</SelectItem>
                <SelectItem value="in_progress">🚀 In Progress</SelectItem>
                <SelectItem value="launched">🎉 Launched</SelectItem>
                <SelectItem value="archived">📦 Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* MVP Grid */}
        {isLoading ? (
          <div className="text-center py-12 text-gray-400">
            Loading MVPs...
          </div>
        ) : mvps.length === 0 ? (
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-12 text-center">
              <Sparkles className="w-12 h-12 mx-auto mb-4 text-purple-400" />
              <h3 className="text-xl font-semibold mb-2">No MVPs yet</h3>
              <p className="text-gray-400 mb-6">
                Create your first MVP blueprint to get started
              </p>
              <Button 
                onClick={() => setCreateDialogOpen(true)}
                className="bg-purple-600 hover:bg-purple-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Your First MVP
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mvps.map((mvp) => (
              <Card 
                key={mvp.id} 
                className="bg-gray-800/50 border-gray-700 hover:border-blue-500/50 transition-all"
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <CardTitle className="text-lg">{mvp.name}</CardTitle>
                    <span className={`text-xs px-2 py-1 rounded font-medium ${
                      stageConfig[mvp.stage]?.color || 'bg-gray-600/20 text-gray-400'
                    }`}>
                      {stageConfig[mvp.stage]?.icon} {stageConfig[mvp.stage]?.label || mvp.stage}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 line-clamp-2">
                    {mvp.description || 'No description'}
                  </p>
                  <div className="flex gap-2 mt-2">
                    <span className="text-xs px-2 py-1 bg-gray-700 rounded">
                      {mvp.target_platform}
                    </span>
                    <span className="text-xs px-2 py-1 bg-gray-700 rounded">
                      {mvp.app_type}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-blue-900/20 border border-blue-500/30 rounded">
                      <div className="flex items-center gap-2 mb-1">
                        <Map className="w-4 h-4 text-blue-400" />
                        <span className="text-xs text-gray-400">Map Items</span>
                      </div>
                      <div className="text-xl font-bold">{mvp.stats.map_item_count}</div>
                    </div>
                    <div className="p-3 bg-green-900/20 border border-green-500/30 rounded">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckSquare className="w-4 h-4 text-green-400" />
                        <span className="text-xs text-gray-400">Tasks</span>
                      </div>
                      <div className="text-xl font-bold">{mvp.stats.task_count}</div>
                    </div>
                  </div>

                  {mvp.stats.task_count > 0 && (
                    <div className="flex gap-2 text-xs">
                      <span className="px-2 py-1 bg-gray-700 rounded">
                        {mvp.stats.todo_count} todo
                      </span>
                      <span className="px-2 py-1 bg-blue-600/20 text-blue-400 rounded">
                        {mvp.stats.in_progress_count} active
                      </span>
                      <span className="px-2 py-1 bg-green-600/20 text-green-400 rounded">
                        {mvp.stats.done_count} done
                      </span>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 pt-2 border-t border-gray-700">
                    <Link to={createPageUrl('ProjectOverview') + `?id=${mvp.id}`} className="flex-1">
                      <Button variant="outline" className="w-full">
                        Open
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDuplicate(mvp.id, mvp.name)}
                      disabled={duplicatingId === mvp.id}
                      className="px-3"
                    >
                      {duplicatingId === mvp.id ? (
                        '...'
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Create MVP Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="bg-[#0d1117] border-gray-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              Create New MVP
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <label className="text-sm font-medium mb-2 block text-gray-300">MVP Name</label>
              <Input
                value={newMvpName}
                onChange={(e) => setNewMvpName(e.target.value)}
                placeholder="My Awesome App"
                className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500 h-11"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block text-gray-300">Description (Optional)</label>
              <Input
                value={newMvpDescription}
                onChange={(e) => setNewMvpDescription(e.target.value)}
                placeholder="What this MVP is about..."
                className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500 h-11"
              />
            </div>
            <div className="flex gap-3 justify-end pt-4 border-t border-gray-800">
              <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent" onClick={() => setCreateDialogOpen(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleCreateMvp}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              >
                Create MVP
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}