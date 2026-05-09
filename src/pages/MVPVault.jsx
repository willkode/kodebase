import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Plus, Search, Copy, Map, CheckSquare, Sparkles, Filter, ArrowRight, MoreHorizontal, Trash2, Calendar, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { ProAccessGate } from "@/components/ProAccessGate";
import NoIndex from "@/components/seo/NoIndex";

export default function MVPVault() {
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("all");

  const stageConfig = {
    idea: { label: 'Idea', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30', gradient: 'from-amber-500 to-orange-500', icon: '💡' },
    mapped: { label: 'Mapped', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30', gradient: 'from-blue-500 to-cyan-500', icon: '🗺️' },
    tasks_generated: { label: 'Tasks Ready', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30', gradient: 'from-cyan-500 to-teal-500', icon: '📋' },
    in_progress: { label: 'In Progress', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30', gradient: 'from-purple-500 to-pink-500', icon: '🚀' },
    launched: { label: 'Launched', color: 'bg-green-500/20 text-green-400 border-green-500/30', gradient: 'from-green-500 to-emerald-500', icon: '🎉' },
    archived: { label: 'Archived', color: 'bg-gray-600/20 text-gray-400 border-gray-600/30', gradient: 'from-gray-500 to-gray-600', icon: '📦' },
  };
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [newMvpName, setNewMvpName] = useState("");
  const [newMvpDescription, setNewMvpDescription] = useState("");
  const [duplicatingId, setDuplicatingId] = useState(null);

  const queryClient = useQueryClient();

  const { data: user, isLoading: userLoading } = useQuery({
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
        await queryClient.invalidateQueries({ queryKey: ['user'] });
        await queryClient.refetchQueries({ queryKey: ['user'] });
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
      await queryClient.invalidateQueries({ queryKey: ['mvp-vault'] });
      await queryClient.refetchQueries({ queryKey: ['mvp-vault'] });
    } catch (error) {
      console.error('Failed to create MVP:', error);
      toast.error(error?.message ? `Failed to create MVP: ${error.message}` : 'Failed to create MVP');
    }
  };

  const handleDeleteMvp = async (mvpId) => {
    if (!confirm('Are you sure you want to delete this MVP?')) return;
    try {
      await base44.entities.Project.delete(mvpId);
      toast.success('MVP deleted');
      queryClient.invalidateQueries(['mvp-vault']);
    } catch (error) {
      toast.error('Failed to delete MVP');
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

  const totalMvps = mvps.length;

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <NoIndex />
      {/* Hero Header */}
      <div className="relative overflow-hidden border-b border-gray-800/50">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-white">MVP Vault</h1>
            </div>
            <p className="text-gray-400 text-lg max-w-xl">
              Your command center for building and shipping MVPs. Track progress, manage tasks, and launch faster.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
          {Object.entries(stageConfig).map(([key, config]) => {
            const count = mvps.filter(m => m.stage === key).length;
            return (
              <motion.button
                key={key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setStageFilter(stageFilter === key ? 'all' : key)}
                className={`p-4 rounded-xl border transition-all ${
                  stageFilter === key 
                    ? `${config.color} border-current` 
                    : 'bg-[#161b22] border-gray-800 hover:border-gray-700'
                }`}
              >
                <div className="text-2xl mb-1">{config.icon}</div>
                <div className="text-2xl font-bold text-white">{count}</div>
                <div className="text-xs text-gray-400">{config.label}</div>
              </motion.button>
            );
          })}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
          <Button 
            onClick={() => setCreateDialogOpen(true)}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-6 text-base rounded-xl shadow-lg shadow-purple-500/20"
          >
            <Plus className="w-5 h-5 mr-2" />
            New MVP
          </Button>

          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Search MVPs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 h-12 bg-[#161b22] border-gray-800 rounded-xl text-white placeholder-gray-500"
            />
          </div>

          <Select value={stageFilter} onValueChange={setStageFilter}>
            <SelectTrigger className="w-full sm:w-44 h-12 bg-[#161b22] border-gray-800 rounded-xl text-white">
              <SelectValue placeholder="All Stages" />
            </SelectTrigger>
            <SelectContent className="bg-[#161b22] border-gray-800">
              <SelectItem value="all" className="text-white">All Stages</SelectItem>
              {Object.entries(stageConfig).map(([key, config]) => (
                <SelectItem key={key} value={key} className="text-white">
                  {config.icon} {config.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* MVP Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-gray-400">Loading your MVPs...</p>
            </div>
          </div>
        ) : mvps.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative overflow-hidden rounded-2xl border border-gray-800 bg-gradient-to-br from-[#161b22] to-[#0d1117]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-pink-600/5" />
            <div className="relative p-16 text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Start Your First MVP</h3>
              <p className="text-gray-400 mb-8 max-w-md mx-auto">
                Create your first MVP blueprint and start mapping out your next big idea.
              </p>
              <Button 
                onClick={() => setCreateDialogOpen(true)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg rounded-xl"
              >
                <Plus className="w-5 h-5 mr-2" />
                Create Your First MVP
              </Button>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {mvps.map((mvp, idx) => {
              const stage = stageConfig[mvp.stage] || stageConfig.idea;
              const progress = mvp.stats.task_count > 0 
                ? Math.round((mvp.stats.done_count / mvp.stats.task_count) * 100) 
                : 0;
              
              return (
                <motion.div
                  key={mvp.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card className="group bg-[#161b22] border-gray-800 hover:border-gray-700 transition-all duration-300 overflow-hidden">
                    {/* Gradient top bar */}
                    <div className={`h-1 bg-gradient-to-r ${stage.gradient}`} />
                    
                    <CardContent className="p-6">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-semibold text-white truncate mb-1">
                            {mvp.name}
                          </h3>
                          <p className="text-sm text-gray-500 line-clamp-2 min-h-[40px]">
                            {mvp.description || 'No description yet'}
                          </p>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-gray-400 hover:text-white">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-[#1c2128] border-gray-700">
                            <DropdownMenuItem 
                              onClick={() => handleDuplicate(mvp.id, mvp.name)}
                              className="text-gray-300 hover:text-white focus:text-white"
                            >
                              <Copy className="w-4 h-4 mr-2" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => handleDeleteMvp(mvp.id)}
                              className="text-red-400 hover:text-red-300 focus:text-red-300"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      {/* Stage Badge */}
                      <div className="flex items-center gap-2 mb-4">
                        <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border ${stage.color}`}>
                          <span>{stage.icon}</span>
                          <span>{stage.label}</span>
                        </span>
                        {mvp.created_date && (
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(mvp.created_date).toLocaleDateString()}
                          </span>
                        )}
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="p-3 bg-[#0d1117] rounded-lg border border-gray-800">
                          <div className="flex items-center gap-2 mb-1">
                            <Map className="w-4 h-4 text-blue-400" />
                            <span className="text-xs text-gray-500">Map Items</span>
                          </div>
                          <div className="text-xl font-bold text-white">{mvp.stats.map_item_count}</div>
                        </div>
                        <div className="p-3 bg-[#0d1117] rounded-lg border border-gray-800">
                          <div className="flex items-center gap-2 mb-1">
                            <CheckSquare className="w-4 h-4 text-green-400" />
                            <span className="text-xs text-gray-500">Tasks</span>
                          </div>
                          <div className="text-xl font-bold text-white">{mvp.stats.task_count}</div>
                        </div>
                      </div>

                      {/* Progress bar */}
                      {mvp.stats.task_count > 0 && (
                        <div className="mb-4">
                          <div className="flex items-center justify-between text-xs mb-1.5">
                            <span className="text-gray-500">Progress</span>
                            <span className="text-gray-400">{progress}% complete</span>
                          </div>
                          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                            <div 
                              className={`h-full bg-gradient-to-r ${stage.gradient} transition-all duration-500`}
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                          <div className="flex gap-3 mt-2 text-xs">
                            <span className="text-gray-500">{mvp.stats.todo_count} todo</span>
                            <span className="text-blue-400">{mvp.stats.in_progress_count} active</span>
                            <span className="text-green-400">{mvp.stats.done_count} done</span>
                          </div>
                        </div>
                      )}

                      {/* Open Button */}
                      <Link to={createPageUrl('ProjectOverview') + `?id=${mvp.id}`}>
                        <Button className="w-full bg-transparent border border-gray-700 text-white hover:bg-white/5 hover:border-gray-600 group-hover:border-purple-500/50 transition-all">
                          Open MVP
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Create MVP Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="bg-[#0d1117] border-gray-800 text-white sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-white flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              Create New MVP
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-5 mt-6">
            <div>
              <label className="text-sm font-medium mb-2 block text-gray-300">MVP Name</label>
              <Input
                value={newMvpName}
                onChange={(e) => setNewMvpName(e.target.value)}
                placeholder="My Awesome App"
                className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500 h-12 rounded-xl"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block text-gray-300">Description (Optional)</label>
              <Input
                value={newMvpDescription}
                onChange={(e) => setNewMvpDescription(e.target.value)}
                placeholder="What this MVP is about..."
                className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500 h-12 rounded-xl"
              />
            </div>
            <div className="flex gap-3 justify-end pt-4 border-t border-gray-800">
              <Button 
                variant="outline" 
                className="border-gray-700 text-white hover:bg-white/5 bg-transparent px-6 rounded-xl" 
                onClick={() => setCreateDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleCreateMvp}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 rounded-xl"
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