import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSearchParams, Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Plus, Trash2, ArrowLeft, Sparkles, CheckSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import toast from "react-hot-toast";

const itemTypes = [
  { value: 'problem', label: 'Problem', color: 'bg-red-600/20 text-red-400' },
  { value: 'audience', label: 'Audience', color: 'bg-yellow-600/20 text-yellow-400' },
  { value: 'feature', label: 'Feature', color: 'bg-blue-600/20 text-blue-400' },
  { value: 'user_flow', label: 'User Flow', color: 'bg-purple-600/20 text-purple-400' },
  { value: 'technical_requirement', label: 'Technical Requirement', color: 'bg-green-600/20 text-green-400' },
  { value: 'nice_to_have', label: 'Nice to Have', color: 'bg-gray-600/20 text-gray-400' },
];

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

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.MVPMapItem.create({ ...data, project_id: projectId }),
    onSuccess: () => {
      queryClient.invalidateQueries(['mvp-items']);
      setNewItem({ type: expandedType, title: '', description: '', priority: 'must_have' });
      toast.success('MVP item added');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.MVPMapItem.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries(['mvp-items']);
      toast.success('MVP item deleted');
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
      toast.success(`Created ${count} new tasks from MVP map`);
      queryClient.invalidateQueries(['tasks']);
      setPreview(null); // Clear preview after generation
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link to={createPageUrl('ProjectOverview') + `?id=${projectId}`}>
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Project
            </Button>
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">MVP Map</h1>
              <p className="text-gray-400">{project?.name}</p>
            </div>
            <div className="flex gap-3 items-center flex-wrap">
              <Link to={createPageUrl('TaskBoard') + `?projectId=${projectId}`}>
                {/* No white background buttons - use dark styling */}
                <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-700">
                  <CheckSquare className="w-4 h-4 mr-2" />
                  View Tasks
                </Button>
              </Link>
              <div className="flex gap-3 items-center bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-2">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeShould}
                    onChange={(e) => setIncludeShould(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-purple-600 focus:ring-purple-500"
                  />
                  <span className="text-gray-300">Should have</span>
                </label>
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeCould}
                    onChange={(e) => setIncludeCould(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-purple-600 focus:ring-purple-500"
                  />
                  <span className="text-gray-300">Could have</span>
                </label>
              </div>
              {/* No white background buttons - styled with blue accent */}
              <Button
                onClick={handlePreviewTasks}
                disabled={isPreviewLoading}
                variant="outline"
                className="border-blue-600 text-blue-400 hover:bg-blue-600/20 bg-transparent"
              >
                {isPreviewLoading ? 'Loading...' : 'Preview Tasks'}
              </Button>
              <Button
                onClick={handleGenerateTasks}
                disabled={generatingTasks}
                className="bg-purple-600 hover:bg-purple-700"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                {generatingTasks ? 'Generating...' : 'Confirm & Create'}
              </Button>
            </div>
          </div>
        </div>

        {/* Preview Panel */}
        {preview && (
          <Card className="bg-gray-800/50 border-blue-600/50 mb-6">
            <CardHeader>
              <CardTitle className="text-lg">Task Generation Preview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-6 text-sm">
                <div>
                  <span className="text-gray-400">Eligible items:</span>{' '}
                  <span className="font-semibold">{preview.summary.eligibleMapItems}</span>
                  <span className="text-gray-500"> / {preview.summary.totalMapItems}</span>
                </div>
                <div>
                  <span className="text-gray-400">Existing tasks:</span>{' '}
                  <span className="font-semibold">{preview.summary.totalExistingTasks}</span>
                </div>
                <div>
                  <span className="text-gray-400">New tasks to create:</span>{' '}
                  <span className="font-semibold text-green-400">{preview.summary.totalNewTasks}</span>
                </div>
              </div>

              <div className="max-h-96 overflow-auto border border-gray-700 rounded-lg">
                <table className="min-w-full text-xs">
                  <thead className="bg-gray-900 sticky top-0">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold">MVP Item</th>
                      <th className="px-3 py-2 text-left font-semibold">Type</th>
                      <th className="px-3 py-2 text-left font-semibold">Priority</th>
                      <th className="px-3 py-2 text-center font-semibold">Spec</th>
                      <th className="px-3 py-2 text-center font-semibold">UI</th>
                      <th className="px-3 py-2 text-center font-semibold">Logic</th>
                      <th className="px-3 py-2 text-center font-semibold">Data</th>
                      <th className="px-3 py-2 text-center font-semibold">QA</th>
                    </tr>
                  </thead>
                  <tbody>
                    {preview.items.map((item) => (
                      <tr key={item.mvpItemId} className="border-t border-gray-700 hover:bg-gray-800/30">
                        <td className="px-3 py-2">{item.title}</td>
                        <td className="px-3 py-2">
                          <span className={`px-2 py-0.5 rounded text-xs ${
                            item.type === 'feature' ? 'bg-blue-600/20 text-blue-400' : 'bg-purple-600/20 text-purple-400'
                          }`}>
                            {item.type === 'feature' ? 'Feature' : 'User Flow'}
                          </span>
                        </td>
                        <td className="px-3 py-2">
                          <span className={`px-2 py-0.5 rounded text-xs ${
                            item.priority === 'must_have' ? 'bg-red-600/20 text-red-400' :
                            item.priority === 'should_have' ? 'bg-yellow-600/20 text-yellow-400' :
                            'bg-green-600/20 text-green-400'
                          }`}>
                            {item.priority.replace('_', ' ')}
                          </span>
                        </td>
                        {['spec', 'ui', 'logic', 'data', 'qa'].map((cat) => {
                          const info = item.categories[cat];
                          if (!info) {
                            return <td key={cat} className="px-3 py-2 text-center text-gray-600">–</td>;
                          }
                          return (
                            <td key={cat} className="px-3 py-2 text-center">
                              {info.exists ? (
                                <span className="text-gray-400" title="Task already exists">✓</span>
                              ) : info.willCreate ? (
                                <span className="text-green-400 font-semibold" title="Will create new task">+</span>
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

              <div className="flex items-center justify-between pt-2">
                <p className="text-xs text-gray-400">
                  <span className="text-gray-400">✓ = existing</span>
                  <span className="mx-2">•</span>
                  <span className="text-green-400">+ = will create</span>
                  <span className="mx-2">•</span>
                  <span className="text-gray-600">– = not applicable</span>
                </p>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setPreview(null)}
                  className="text-gray-400"
                >
                  Close Preview
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-6">
          {groupedItems.map((group) => (
            <Card key={group.value} className="bg-gray-800/50 border-gray-700">
              <CardHeader
                className="cursor-pointer hover:bg-gray-800/80 transition-colors"
                onClick={() => setExpandedType(expandedType === group.value ? null : group.value)}
              >
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-sm ${group.color}`}>
                      {group.label}
                    </span>
                    <span className="text-sm text-gray-400">{group.items.length} items</span>
                  </div>
                </CardTitle>
              </CardHeader>
              
              {expandedType === group.value && (
                <CardContent className="space-y-4">
                  {/* Add new item form */}
                  <form onSubmit={handleAddItem} className="p-4 bg-gray-900/50 rounded-lg space-y-3">
                    <Input
                      placeholder="Item title"
                      value={newItem.type === group.value ? newItem.title : ''}
                      onChange={(e) => setNewItem({ ...newItem, type: group.value, title: e.target.value })}
                      className="bg-gray-800 border-gray-700"
                    />
                    <Textarea
                      placeholder="Description"
                      value={newItem.type === group.value ? newItem.description : ''}
                      onChange={(e) => setNewItem({ ...newItem, type: group.value, description: e.target.value })}
                      className="bg-gray-800 border-gray-700"
                    />
                    <div className="flex gap-2">
                      <Select
                        value={newItem.type === group.value ? newItem.priority : 'must_have'}
                        onValueChange={(value) => setNewItem({ ...newItem, priority: value })}
                      >
                        <SelectTrigger className="bg-gray-800 border-gray-700 w-40">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-700">
                          <SelectItem value="must_have">Must Have</SelectItem>
                          <SelectItem value="should_have">Should Have</SelectItem>
                          <SelectItem value="could_have">Could Have</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Item
                      </Button>
                    </div>
                  </form>

                  {/* Existing items */}
                  <div className="space-y-2">
                    {group.items.map((item) => (
                      <div key={item.id} className="p-4 bg-gray-900/30 rounded-lg border border-gray-700">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold">{item.title}</h3>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                item.priority === 'must_have' ? 'bg-red-600/20 text-red-400' :
                                item.priority === 'should_have' ? 'bg-yellow-600/20 text-yellow-400' :
                                'bg-green-600/20 text-green-400'
                              }`}>
                                {item.priority.replace('_', ' ')}
                              </span>
                            </div>
                            <p className="text-sm text-gray-400">{item.description}</p>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => deleteMutation.mutate(item.id)}
                            className="text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}