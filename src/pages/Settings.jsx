import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Plus, Trash2, Edit, BarChart3, Wand2, Settings as SettingsIcon, Cpu, FileCode, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { NewPromptTemplateWizard } from "@/components/NewPromptTemplateWizard";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

export default function Settings() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [wizardOpen, setWizardOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    target_tool: 'base44',
    use_case: 'custom',
    template_body: ''
  });

  const queryClient = useQueryClient();

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
  });

  const { data: templates = [] } = useQuery({
    queryKey: ['templates', user?.workspace_id],
    queryFn: () => base44.entities.PromptTemplate.filter({ workspace_id: user.workspace_id }),
    enabled: !!user?.workspace_id,
  });

  const updateUserMutation = useMutation({
    mutationFn: (data) => base44.auth.updateMe(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['user']);
      toast.success('Preferences updated');
    },
  });

  const createTemplateMutation = useMutation({
    mutationFn: (data) => base44.entities.PromptTemplate.create({ ...data, workspace_id: user.workspace_id }),
    onSuccess: () => {
      queryClient.invalidateQueries(['templates']);
      setDialogOpen(false);
      resetForm();
      toast.success('Template created');
    },
  });

  const updateTemplateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.PromptTemplate.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['templates']);
      setDialogOpen(false);
      resetForm();
      toast.success('Template updated');
    },
  });

  const deleteTemplateMutation = useMutation({
    mutationFn: (id) => base44.entities.PromptTemplate.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries(['templates']);
      toast.success('Template deleted');
    },
  });

  const resetForm = () => {
    setFormData({
      name: '',
      target_tool: 'base44',
      use_case: 'custom',
      template_body: ''
    });
    setEditingTemplate(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingTemplate) {
      updateTemplateMutation.mutate({ id: editingTemplate.id, data: formData });
    } else {
      createTemplateMutation.mutate(formData);
    }
  };

  const handleEdit = (template) => {
    setEditingTemplate(template);
    setFormData({
      name: template.name,
      target_tool: template.target_tool,
      use_case: template.use_case,
      template_body: template.template_body
    });
    setDialogOpen(true);
  };

  const toolColors = {
    base44: 'bg-purple-600/20 text-purple-400 border-purple-500/30',
    claude: 'bg-orange-600/20 text-orange-400 border-orange-500/30',
    chatgpt: 'bg-green-600/20 text-green-400 border-green-500/30',
    generic: 'bg-gray-600/20 text-gray-400 border-gray-500/30'
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-gray-600 to-gray-700 rounded-xl">
                <SettingsIcon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white">Settings</h1>
                <p className="text-gray-400 mt-1">Manage your preferences and prompt templates</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* AI Model Preference */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-[#0d1117] border-gray-800 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-blue-600 to-cyan-600" />
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-600/20 rounded-lg">
                      <Cpu className="w-5 h-5 text-blue-400" />
                    </div>
                    <h2 className="text-lg font-semibold text-white">AI Model Preference</h2>
                  </div>
                  <div className="flex items-center gap-4">
                    <Select
                      value={user?.preferred_ai_model || 'gpt-4'}
                      onValueChange={(value) => updateUserMutation.mutate({ preferred_ai_model: value })}
                    >
                      <SelectTrigger className="bg-[#161b22] border-gray-700 w-64 h-11 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-[#161b22] border-gray-700">
                        <SelectItem value="gpt-4" className="text-white">GPT-4</SelectItem>
                        <SelectItem value="gpt-3.5-turbo" className="text-white">GPT-3.5 Turbo</SelectItem>
                        <SelectItem value="claude-3-opus" className="text-white">Claude 3 Opus</SelectItem>
                        <SelectItem value="claude-3-sonnet" className="text-white">Claude 3 Sonnet</SelectItem>
                        <SelectItem value="generic" className="text-white">Generic</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-sm text-gray-400">Default AI model for prompt generation</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Prompt Templates */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="bg-[#0d1117] border-gray-800 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-purple-600 to-pink-600" />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-600/20 rounded-lg">
                        <FileCode className="w-5 h-5 text-purple-400" />
                      </div>
                      <h2 className="text-lg font-semibold text-white">Prompt Templates</h2>
                    </div>
                    <div className="flex gap-2">
                      <Link to={createPageUrl('PromptAnalytics')}>
                        <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-white/5 hover:text-white bg-transparent">
                          <BarChart3 className="w-4 h-4 mr-2" />
                          Analytics
                        </Button>
                      </Link>
                      <Button 
                        className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                        onClick={() => setWizardOpen(true)}
                      >
                        <Wand2 className="w-4 h-4 mr-2" />
                        AI Wizard
                      </Button>
                      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                        <DialogTrigger asChild>
                          <Button className="bg-purple-600 hover:bg-purple-700" onClick={resetForm}>
                            <Plus className="w-4 h-4 mr-2" />
                            New Template
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-[#0d1117] border-gray-800 text-white max-w-3xl">
                          <DialogHeader>
                            <DialogTitle className="text-white flex items-center gap-2">
                              <Sparkles className="w-5 h-5 text-purple-400" />
                              {editingTemplate ? 'Edit Template' : 'Create New Template'}
                            </DialogTitle>
                          </DialogHeader>
                          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                            <div>
                              <label className="text-sm font-medium mb-2 block text-gray-300">Template Name</label>
                              <Input
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="e.g., Build Page for Base44"
                                required
                                className="bg-[#161b22] border-gray-700 text-white h-11"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="text-sm font-medium mb-2 block text-gray-300">Target Tool</label>
                                <Select value={formData.target_tool} onValueChange={(value) => setFormData({ ...formData, target_tool: value })}>
                                  <SelectTrigger className="bg-[#161b22] border-gray-700 text-white h-11">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="bg-[#161b22] border-gray-700">
                                    <SelectItem value="base44">Base44</SelectItem>
                                    <SelectItem value="claude">Claude</SelectItem>
                                    <SelectItem value="chatgpt">ChatGPT</SelectItem>
                                    <SelectItem value="generic">Generic</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <label className="text-sm font-medium mb-2 block text-gray-300">Use Case</label>
                                <Select value={formData.use_case} onValueChange={(value) => setFormData({ ...formData, use_case: value })}>
                                  <SelectTrigger className="bg-[#161b22] border-gray-700 text-white h-11">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="bg-[#161b22] border-gray-700">
                                    <SelectItem value="scaffold_app">Scaffold App</SelectItem>
                                    <SelectItem value="build_page">Build Page</SelectItem>
                                    <SelectItem value="db_schema">Database Schema</SelectItem>
                                    <SelectItem value="rls">Row Level Security</SelectItem>
                                    <SelectItem value="tests">Tests</SelectItem>
                                    <SelectItem value="custom">Custom</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                            <div>
                              <label className="text-sm font-medium mb-2 block text-gray-300">Template Body</label>
                              <Textarea
                                value={formData.template_body}
                                onChange={(e) => setFormData({ ...formData, template_body: e.target.value })}
                                placeholder="Use placeholders like {{project_name}}, {{task_title}}, {{task_description}}, {{mvp_context}}"
                                className="bg-[#161b22] border-gray-700 min-h-[250px] font-mono text-sm text-gray-300"
                                required
                              />
                              <p className="text-xs text-gray-500 mt-2">
                                Available placeholders: {'{{project_name}}'}, {'{{project_description}}'}, {'{{task_title}}'}, {'{{task_description}}'}, {'{{mvp_context}}'}, {'{{target_tool}}'}
                              </p>
                            </div>
                            <div className="flex justify-end gap-3 pt-4 border-t border-gray-800">
                              <Button type="button" variant="outline" className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent" onClick={() => setDialogOpen(false)}>
                                Cancel
                              </Button>
                              <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
                                {editingTemplate ? 'Update Template' : 'Create Template'}
                              </Button>
                            </div>
                          </form>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {templates.length === 0 ? (
                      <div className="text-center py-12 border border-dashed border-gray-700 rounded-xl">
                        <FileCode className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                        <h3 className="text-lg font-semibold text-white mb-1">No templates yet</h3>
                        <p className="text-gray-400 text-sm mb-4">Create your first prompt template to get started</p>
                        <Button 
                          className="bg-purple-600 hover:bg-purple-700"
                          onClick={() => {
                            resetForm();
                            setDialogOpen(true);
                          }}
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Create Template
                        </Button>
                      </div>
                    ) : (
                      templates.map((template, idx) => (
                        <motion.div
                          key={template.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="p-4 bg-[#161b22] rounded-xl border border-gray-800 hover:border-gray-700 transition-colors group"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2 flex-wrap">
                                <h3 className="font-semibold text-white">{template.name}</h3>
                                <span className={`text-xs px-2 py-0.5 rounded border ${toolColors[template.target_tool] || toolColors.generic}`}>
                                  {template.target_tool}
                                </span>
                                <span className="text-xs px-2 py-0.5 bg-gray-700/50 text-gray-400 rounded">
                                  {template.use_case?.replace('_', ' ')}
                                </span>
                              </div>
                              <p className="text-sm text-gray-400 line-clamp-2 font-mono">{template.template_body}</p>
                            </div>
                            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleEdit(template)}
                                className="h-8 w-8 p-0 text-gray-400 hover:text-white hover:bg-white/10"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => deleteTemplateMutation.mutate(template.id)}
                                className="h-8 w-8 p-0 text-red-400 hover:text-red-300 hover:bg-red-500/10"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* AI Wizard Modal */}
      {wizardOpen && user?.workspace_id && (
        <NewPromptTemplateWizard
          workspaceId={user.workspace_id}
          onClose={() => setWizardOpen(false)}
          onCreated={() => {
            queryClient.invalidateQueries(['templates']);
            setWizardOpen(false);
          }}
        />
      )}
    </div>
  );
}