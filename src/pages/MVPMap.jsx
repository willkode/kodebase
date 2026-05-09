import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSearchParams, Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Plus, Trash2, ArrowLeft, Sparkles, ChevronDown, ChevronRight, Layers, Target, Users, AlertTriangle, Wrench, Gift, Map, Wand2, LayoutGrid, GitBranch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import MVPChartView from "@/components/MVPChartView";
import NoIndex from "@/components/seo/NoIndex";

const itemTypes = [
  { value: 'problem', label: 'Problem', icon: AlertTriangle, color: 'text-red-400', bgColor: 'bg-red-500/20', borderColor: 'border-red-500/30', gradient: 'from-red-500 to-rose-500' },
  { value: 'audience', label: 'Audience', icon: Users, color: 'text-amber-400', bgColor: 'bg-amber-500/20', borderColor: 'border-amber-500/30', gradient: 'from-amber-500 to-orange-500' },
  { value: 'feature', label: 'Feature', icon: Layers, color: 'text-blue-400', bgColor: 'bg-blue-500/20', borderColor: 'border-blue-500/30', gradient: 'from-blue-500 to-cyan-500' },
  { value: 'user_flow', label: 'User Flow', icon: Target, color: 'text-purple-400', bgColor: 'bg-purple-500/20', borderColor: 'border-purple-500/30', gradient: 'from-purple-500 to-pink-500' },
  { value: 'technical_requirement', label: 'Technical', icon: Wrench, color: 'text-green-400', bgColor: 'bg-green-500/20', borderColor: 'border-green-500/30', gradient: 'from-green-500 to-emerald-500' },
  { value: 'nice_to_have', label: 'Nice to Have', icon: Gift, color: 'text-gray-400', bgColor: 'bg-gray-500/20', borderColor: 'border-gray-500/30', gradient: 'from-gray-500 to-gray-600' },
];

const priorityConfig = {
  must_have: { label: 'Must Have', color: 'text-red-400', bgColor: 'bg-red-500/20', borderColor: 'border-red-500/30' },
  should_have: { label: 'Should Have', color: 'text-yellow-400', bgColor: 'bg-yellow-500/20', borderColor: 'border-yellow-500/30' },
  could_have: { label: 'Could Have', color: 'text-green-400', bgColor: 'bg-green-500/20', borderColor: 'border-green-500/30' },
};

export default function MVPMap() {
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get('projectId');
  const [expandedType, setExpandedType] = useState('feature');
  const [newItem, setNewItem] = useState({ type: 'feature', title: '', description: '', priority: 'must_have' });
  const [generatingTasks, setGeneratingTasks] = useState(false);
  const [includeShould, setIncludeShould] = useState(true);
  const [includeCould, setIncludeCould] = useState(false);
  const [preview, setPreview] = useState(null);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'chart'

  const queryClient = useQueryClient();

  const { data: project } = useQuery({
    queryKey: ['project', projectId],
    queryFn: () => base44.entities.Project.filter({ id: projectId }).then(res => res[0]),
    enabled: !!projectId,
  });

  const { data: mvpItems = [] } = useQuery({
    queryKey: ['mvp-items', projectId],
    queryFn: () => base44.entities.MVPMapItem.filter({ project_id: projectId }),
    enabled: !!projectId,
  });

  const { data: tasks = [] } = useQuery({
    queryKey: ['tasks', projectId],
    queryFn: () => base44.entities.Task.filter({ project_id: projectId }),
    enabled: !!projectId,
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.MVPMapItem.create({ ...data, project_id: projectId }),
    onSuccess: () => {
      queryClient.invalidateQueries(['mvp-items']);
      setNewItem({ type: expandedType, title: '', description: '', priority: 'must_have' });
      toast.success('Item added');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.MVPMapItem.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries(['mvp-items']);
      toast.success('Item deleted');
    },
  });

  const handleAddItem = (e) => {
    e.preventDefault();
    if (newItem.title.trim()) {
      createMutation.mutate(newItem);
    }
  };

  const handlePreviewTasks = async () => {
    setIsPreviewLoading(true);
    try {
      const response = await base44.functions.invoke('previewMvpTasks', { 
        project_id: projectId,
        include_should: includeShould,
        include_could: includeCould
      });
      setPreview(response.data);
    } catch (error) {
      toast.error('Failed to preview tasks');
    } finally {
      setIsPreviewLoading(false);
    }
  };

  const handleGenerateTasks = async () => {
    setGeneratingTasks(true);
    try {
      const response = await base44.functions.invoke('generateTasks', { 
        project_id: projectId,
        include_should: includeShould,
        include_could: includeCould
      });
      const count = response.data.created || 0;
      toast.success(`Created ${count} new tasks`);
      queryClient.invalidateQueries(['tasks']);
      setPreview(null);
    } catch (error) {
      toast.error('Failed to generate tasks');
    } finally {
      setGeneratingTasks(false);
    }
  };

  const groupedItems = itemTypes.map(type => ({
    ...type,
    items: mvpItems.filter(item => item.type === type.value)
  }));

  const totalItems = mvpItems.length;

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <NoIndex />
      {/* Hero Header */}
      <div className="relative overflow-hidden border-b border-gray-800/50">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-8">
          <Link to={createPageUrl('ProjectOverview') + `?id=${projectId}`}>
            <Button variant="ghost" className="mb-6 text-gray-400 hover:text-white hover:bg-white/5 -ml-2">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Project
            </Button>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              {/* Left: Title */}
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl">
                  <Map className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">MVP Map</h1>
                  <p className="text-gray-400">{project?.name}</p>
                </div>
              </div>

              {/* Right: Actions */}
              <div className="flex flex-wrap items-center gap-3">
                {/* View Mode Toggle */}
                <div className="flex items-center bg-[#161b22] border border-gray-800 rounded-xl p-1">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                      viewMode === 'list' 
                        ? 'bg-white/10 text-white' 
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                    List
                  </button>
                  <button
                    onClick={() => setViewMode('chart')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                      viewMode === 'chart' 
                        ? 'bg-white/10 text-white' 
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <GitBranch className="w-4 h-4" />
                    Chart
                  </button>
                </div>

                {/* MVP Wizard Button */}
                <Link to={createPageUrl('MVPWizard') + `?projectId=${projectId}`}>
                  <Button
                    variant="outline"
                    className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10 bg-transparent rounded-xl px-5"
                  >
                    <Wand2 className="w-4 h-4 mr-2" />
                    AI Wizard
                  </Button>
                </Link>

                {/* Include Options */}
                <div className="flex items-center gap-4 px-4 py-2.5 bg-[#161b22] border border-gray-800 rounded-xl">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeShould}
                      onChange={(e) => setIncludeShould(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-purple-500 focus:ring-purple-500 focus:ring-offset-0"
                    />
                    <span className="text-sm text-gray-300">Should have</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeCould}
                      onChange={(e) => setIncludeCould(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-purple-500 focus:ring-purple-500 focus:ring-offset-0"
                    />
                    <span className="text-sm text-gray-300">Could have</span>
                  </label>
                </div>

                <Button
                  onClick={handlePreviewTasks}
                  disabled={isPreviewLoading || totalItems === 0}
                  variant="outline"
                  className="border-gray-700 text-white hover:bg-white/5 bg-transparent rounded-xl px-5"
                >
                  {isPreviewLoading ? 'Loading...' : 'Preview Tasks'}
                </Button>

                <Button
                  onClick={handleGenerateTasks}
                  disabled={generatingTasks || totalItems === 0}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl px-5 shadow-lg shadow-purple-500/20"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  {generatingTasks ? 'Generating...' : 'Generate Tasks'}
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 mt-6">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-500">Total Items:</span>
                <span className="font-semibold text-white">{totalItems}</span>
              </div>
              {itemTypes.map(type => {
                const count = mvpItems.filter(i => i.type === type.value).length;
                if (count === 0) return null;
                return (
                  <div key={type.value} className="flex items-center gap-1.5 text-sm">
                    <type.icon className={`w-4 h-4 ${type.color}`} />
                    <span className="text-gray-400">{count}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Chart View */}
        {viewMode === 'chart' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-[#161b22] border border-gray-800 rounded-2xl mb-8"
          >
            <MVPChartView 
              mvpItems={mvpItems} 
              tasks={tasks} 
              projectName={project?.name} 
            />
          </motion.div>
        )}

        {/* Preview Panel */}
        <AnimatePresence>
          {preview && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card className="bg-[#161b22] border-purple-500/30 mb-8">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-purple-400" />
                      Task Generation Preview
                    </h3>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setPreview(null)}
                      className="text-gray-400 hover:text-white"
                    >
                      Close
                    </Button>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="p-4 bg-[#0d1117] rounded-xl border border-gray-800">
                      <div className="text-2xl font-bold text-white">{preview.summary.eligibleMapItems}</div>
                      <div className="text-sm text-gray-500">Eligible Items</div>
                    </div>
                    <div className="p-4 bg-[#0d1117] rounded-xl border border-gray-800">
                      <div className="text-2xl font-bold text-gray-400">{preview.summary.totalExistingTasks}</div>
                      <div className="text-sm text-gray-500">Existing Tasks</div>
                    </div>
                    <div className="p-4 bg-[#0d1117] rounded-xl border border-gray-800">
                      <div className="text-2xl font-bold text-green-400">{preview.summary.totalNewTasks}</div>
                      <div className="text-sm text-gray-500">New Tasks</div>
                    </div>
                  </div>

                  <div className="max-h-80 overflow-auto rounded-xl border border-gray-800">
                    <table className="min-w-full text-sm">
                      <thead className="bg-[#0d1117] sticky top-0">
                        <tr>
                          <th className="px-4 py-3 text-left font-medium text-gray-400">Item</th>
                          <th className="px-4 py-3 text-left font-medium text-gray-400">Type</th>
                          <th className="px-4 py-3 text-left font-medium text-gray-400">Priority</th>
                          <th className="px-4 py-3 text-center font-medium text-gray-400">Spec</th>
                          <th className="px-4 py-3 text-center font-medium text-gray-400">UI</th>
                          <th className="px-4 py-3 text-center font-medium text-gray-400">Logic</th>
                          <th className="px-4 py-3 text-center font-medium text-gray-400">Data</th>
                          <th className="px-4 py-3 text-center font-medium text-gray-400">QA</th>
                        </tr>
                      </thead>
                      <tbody>
                        {preview.items.map((item) => (
                          <tr key={item.mvpItemId} className="border-t border-gray-800 hover:bg-white/5">
                            <td className="px-4 py-3 text-white">{item.title}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2 py-1 rounded text-xs ${
                                item.type === 'feature' ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-purple-400'
                              }`}>
                                {item.type === 'feature' ? 'Feature' : 'Flow'}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <span className={`px-2 py-1 rounded text-xs ${priorityConfig[item.priority]?.bgColor} ${priorityConfig[item.priority]?.color}`}>
                                {priorityConfig[item.priority]?.label}
                              </span>
                            </td>
                            {['spec', 'ui', 'logic', 'data', 'qa'].map((cat) => {
                              const info = item.categories[cat];
                              if (!info) return <td key={cat} className="px-4 py-3 text-center text-gray-600">–</td>;
                              return (
                                <td key={cat} className="px-4 py-3 text-center">
                                  {info.exists ? (
                                    <span className="text-gray-500">✓</span>
                                  ) : info.willCreate ? (
                                    <span className="text-green-400 font-bold">+</span>
                                  ) : (
                                    <span className="text-gray-600">–</span>
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex items-center gap-6 mt-4 text-xs text-gray-500">
                    <span>✓ = existing</span>
                    <span className="text-green-400">+ = will create</span>
                    <span>– = n/a</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Item Categories - List View */}
        {viewMode === 'list' && (
        <div className="space-y-4">
          {groupedItems.map((group, idx) => {
            const isExpanded = expandedType === group.value;
            const Icon = group.icon;
            
            return (
              <motion.div
                key={group.value}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card className={`bg-[#161b22] border-gray-800 overflow-hidden transition-all ${isExpanded ? 'border-gray-700' : ''}`}>
                  {/* Header */}
                  <button
                    onClick={() => setExpandedType(isExpanded ? null : group.value)}
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2.5 rounded-xl ${group.bgColor}`}>
                        <Icon className={`w-5 h-5 ${group.color}`} />
                      </div>
                      <div className="text-left">
                        <h3 className="font-semibold text-white">{group.label}</h3>
                        <p className="text-sm text-gray-500">{group.items.length} items</p>
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                  
                  {/* Content */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <CardContent className="px-6 pb-6 pt-0">
                          {/* Add new item form */}
                          <form onSubmit={handleAddItem} className="p-5 bg-[#0d1117] rounded-xl border border-gray-800 mb-4">
                            <div className="space-y-4">
                              <Input
                                placeholder="Item title"
                                value={newItem.type === group.value ? newItem.title : ''}
                                onChange={(e) => setNewItem({ ...newItem, type: group.value, title: e.target.value })}
                                className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500 h-11 rounded-lg"
                              />
                              <Textarea
                                placeholder="Description (optional)"
                                value={newItem.type === group.value ? newItem.description : ''}
                                onChange={(e) => setNewItem({ ...newItem, type: group.value, description: e.target.value })}
                                className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500 min-h-[80px] rounded-lg"
                              />
                              <div className="flex gap-3">
                                <Select
                                  value={newItem.type === group.value ? newItem.priority : 'must_have'}
                                  onValueChange={(value) => setNewItem({ ...newItem, priority: value })}
                                >
                                  <SelectTrigger className="bg-[#161b22] border-gray-700 w-40 h-11 rounded-lg text-white">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="bg-[#161b22] border-gray-700">
                                    <SelectItem value="must_have" className="text-white">Must Have</SelectItem>
                                    <SelectItem value="should_have" className="text-white">Should Have</SelectItem>
                                    <SelectItem value="could_have" className="text-white">Could Have</SelectItem>
                                  </SelectContent>
                                </Select>
                                <Button 
                                  type="submit" 
                                  disabled={createMutation.isPending}
                                  className={`bg-gradient-to-r ${group.gradient} hover:opacity-90 rounded-lg px-5`}
                                >
                                  <Plus className="w-4 h-4 mr-2" />
                                  Add Item
                                </Button>
                              </div>
                            </div>
                          </form>

                          {/* Existing items */}
                          {group.items.length > 0 && (
                            <div className="space-y-2">
                              {group.items.map((item) => (
                                <div 
                                  key={item.id} 
                                  className="group p-4 bg-[#0d1117] rounded-xl border border-gray-800 hover:border-gray-700 transition-colors"
                                >
                                  <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-2 mb-1">
                                        <h4 className="font-medium text-white truncate">{item.title}</h4>
                                        <span className={`text-xs px-2 py-0.5 rounded-full border ${priorityConfig[item.priority]?.bgColor} ${priorityConfig[item.priority]?.color} ${priorityConfig[item.priority]?.borderColor}`}>
                                          {priorityConfig[item.priority]?.label}
                                        </span>
                                      </div>
                                      {item.description && (
                                        <p className="text-sm text-gray-500 line-clamp-2">{item.description}</p>
                                      )}
                                    </div>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() => deleteMutation.mutate(item.id)}
                                      className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </CardContent>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
            </motion.div>
            );
          })}
        </div>
        )}
      </div>
    </div>
  );
}