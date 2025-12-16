import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Settings, Plus, Trash2, Edit2, Save, X, Shield, Zap, Layers, FileCode, TestTube, BookOpen, Code, ToggleLeft, ToggleRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";
import toast from "react-hot-toast";

const categoryConfig = {
  security: { icon: Shield, color: 'text-red-400', bg: 'bg-red-500/20' },
  performance: { icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
  architecture: { icon: Layers, color: 'text-blue-400', bg: 'bg-blue-500/20' },
  style: { icon: FileCode, color: 'text-purple-400', bg: 'bg-purple-500/20' },
  testing: { icon: TestTube, color: 'text-green-400', bg: 'bg-green-500/20' },
  documentation: { icon: BookOpen, color: 'text-cyan-400', bg: 'bg-cyan-500/20' },
  custom: { icon: Code, color: 'text-gray-400', bg: 'bg-gray-500/20' }
};

export function CodeReviewSettings({ workspaceId, isOpen, onClose }) {
  const [showAddRule, setShowAddRule] = useState(false);
  const [editingRule, setEditingRule] = useState(null);
  const [ruleForm, setRuleForm] = useState({
    name: '',
    description: '',
    category: 'custom',
    severity: 'major',
    pattern: '',
    recommendation: '',
    priority: 50,
    file_patterns: [],
    enabled: true
  });

  const queryClient = useQueryClient();

  const { data: rules = [], isLoading } = useQuery({
    queryKey: ['code-review-rules', workspaceId],
    queryFn: () => base44.entities.CodeReviewRule.filter({ workspace_id: workspaceId }),
    enabled: !!workspaceId && isOpen
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.CodeReviewRule.create({ ...data, workspace_id: workspaceId }),
    onSuccess: () => {
      toast.success('Rule created');
      queryClient.invalidateQueries(['code-review-rules']);
      resetForm();
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.CodeReviewRule.update(id, data),
    onSuccess: () => {
      toast.success('Rule updated');
      queryClient.invalidateQueries(['code-review-rules']);
      resetForm();
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.CodeReviewRule.delete(id),
    onSuccess: () => {
      toast.success('Rule deleted');
      queryClient.invalidateQueries(['code-review-rules']);
    }
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, enabled }) => base44.entities.CodeReviewRule.update(id, { enabled }),
    onSuccess: () => queryClient.invalidateQueries(['code-review-rules'])
  });

  const resetForm = () => {
    setRuleForm({
      name: '',
      description: '',
      category: 'custom',
      severity: 'major',
      pattern: '',
      recommendation: '',
      priority: 50,
      file_patterns: [],
      enabled: true
    });
    setShowAddRule(false);
    setEditingRule(null);
  };

  const handleSave = () => {
    if (!ruleForm.name.trim()) {
      toast.error('Please enter a rule name');
      return;
    }
    if (editingRule) {
      updateMutation.mutate({ id: editingRule.id, data: ruleForm });
    } else {
      createMutation.mutate(ruleForm);
    }
  };

  const handleEdit = (rule) => {
    setEditingRule(rule);
    setRuleForm({
      name: rule.name,
      description: rule.description || '',
      category: rule.category,
      severity: rule.severity || 'major',
      pattern: rule.pattern || '',
      recommendation: rule.recommendation || '',
      priority: rule.priority || 50,
      file_patterns: rule.file_patterns || [],
      enabled: rule.enabled !== false
    });
    setShowAddRule(true);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#0d1117] border-gray-800 text-white max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-white flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
              <Settings className="w-5 h-5 text-white" />
            </div>
            Custom Review Rules
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4 space-y-4">
          {/* Add Rule Button */}
          <Button
            onClick={() => { resetForm(); setShowAddRule(true); }}
            className="w-full bg-[#161b22] border border-gray-700 hover:border-purple-500/50 hover:bg-white/5 text-white rounded-xl h-12"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Custom Rule
          </Button>

          {/* Add/Edit Rule Form */}
          {showAddRule && (
            <div className="p-5 bg-[#161b22] border border-gray-800 rounded-xl space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-white">{editingRule ? 'Edit Rule' : 'New Rule'}</h4>
                <Button variant="ghost" size="sm" onClick={resetForm} className="text-gray-400 hover:text-white">
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Rule Name</label>
                  <Input
                    value={ruleForm.name}
                    onChange={(e) => setRuleForm({ ...ruleForm, name: e.target.value })}
                    placeholder="e.g., No console.log"
                    className="bg-[#0d1117] border-gray-700 text-white rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Category</label>
                  <Select value={ruleForm.category} onValueChange={(v) => setRuleForm({ ...ruleForm, category: v })}>
                    <SelectTrigger className="bg-[#0d1117] border-gray-700 text-white rounded-lg">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#161b22] border-gray-700">
                      {Object.entries(categoryConfig).map(([key, config]) => (
                        <SelectItem key={key} value={key} className="text-white">
                          <span className="flex items-center gap-2">
                            <config.icon className={`w-4 h-4 ${config.color}`} />
                            {key.charAt(0).toUpperCase() + key.slice(1)}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">Description</label>
                <Textarea
                  value={ruleForm.description}
                  onChange={(e) => setRuleForm({ ...ruleForm, description: e.target.value })}
                  placeholder="What does this rule check for?"
                  className="bg-[#0d1117] border-gray-700 text-white rounded-lg min-h-[80px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Severity</label>
                  <Select value={ruleForm.severity} onValueChange={(v) => setRuleForm({ ...ruleForm, severity: v })}>
                    <SelectTrigger className="bg-[#0d1117] border-gray-700 text-white rounded-lg">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#161b22] border-gray-700">
                      <SelectItem value="critical" className="text-red-400">Critical</SelectItem>
                      <SelectItem value="major" className="text-yellow-400">Major</SelectItem>
                      <SelectItem value="minor" className="text-blue-400">Minor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Priority: {ruleForm.priority}</label>
                  <Slider
                    value={[ruleForm.priority]}
                    onValueChange={([v]) => setRuleForm({ ...ruleForm, priority: v })}
                    min={1}
                    max={100}
                    step={1}
                    className="mt-3"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">Pattern (regex or code snippet)</label>
                <Input
                  value={ruleForm.pattern}
                  onChange={(e) => setRuleForm({ ...ruleForm, pattern: e.target.value })}
                  placeholder="e.g., console\.(log|debug|info)"
                  className="bg-[#0d1117] border-gray-700 text-white font-mono text-sm rounded-lg"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">Recommendation</label>
                <Textarea
                  value={ruleForm.recommendation}
                  onChange={(e) => setRuleForm({ ...ruleForm, recommendation: e.target.value })}
                  placeholder="How should this be fixed?"
                  className="bg-[#0d1117] border-gray-700 text-white rounded-lg min-h-[60px]"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">File Patterns (comma-separated)</label>
                <Input
                  value={(ruleForm.file_patterns || []).join(', ')}
                  onChange={(e) => setRuleForm({ ...ruleForm, file_patterns: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                  placeholder="e.g., *.js, *.tsx, src/**/*.ts"
                  className="bg-[#0d1117] border-gray-700 text-white rounded-lg"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button variant="outline" onClick={resetForm} className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent rounded-lg">
                  Cancel
                </Button>
                <Button onClick={handleSave} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg">
                  <Save className="w-4 h-4 mr-2" />
                  {editingRule ? 'Update' : 'Create'} Rule
                </Button>
              </div>
            </div>
          )}

          {/* Rules List */}
          <div className="space-y-3">
            {isLoading ? (
              <div className="text-center py-8 text-gray-400">Loading rules...</div>
            ) : rules.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <Settings className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm">No custom rules yet</p>
              </div>
            ) : (
              rules.map(rule => {
                const config = categoryConfig[rule.category] || categoryConfig.custom;
                const Icon = config.icon;
                return (
                  <div
                    key={rule.id}
                    className={`p-4 bg-[#161b22] border border-gray-800 rounded-xl ${!rule.enabled ? 'opacity-50' : ''}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <div className={`p-2 rounded-lg ${config.bg}`}>
                          <Icon className={`w-4 h-4 ${config.color}`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-white">{rule.name}</h4>
                            <span className={`text-xs px-2 py-0.5 rounded ${
                              rule.severity === 'critical' ? 'bg-red-500/20 text-red-400' :
                              rule.severity === 'major' ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-blue-500/20 text-blue-400'
                            }`}>
                              {rule.severity}
                            </span>
                            <span className="text-xs text-gray-500">Priority: {rule.priority || 50}</span>
                          </div>
                          {rule.description && (
                            <p className="text-sm text-gray-400">{rule.description}</p>
                          )}
                          {rule.pattern && (
                            <code className="text-xs text-purple-400 bg-purple-500/10 px-2 py-1 rounded mt-2 inline-block">
                              {rule.pattern}
                            </code>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleMutation.mutate({ id: rule.id, enabled: !rule.enabled })}
                          className="text-gray-400 hover:text-white transition-colors"
                        >
                          {rule.enabled ? (
                            <ToggleRight className="w-6 h-6 text-green-400" />
                          ) : (
                            <ToggleLeft className="w-6 h-6" />
                          )}
                        </button>
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(rule)} className="text-gray-400 hover:text-white">
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => deleteMutation.mutate(rule.id)} className="text-gray-400 hover:text-red-400">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}