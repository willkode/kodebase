import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Plus, Trash2, Edit, Save, BarChart3, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { NewPromptTemplateWizard } from "@/components/NewPromptTemplateWizard";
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Settings</h1>

        <div className="space-y-6">
          {/* User Preferences */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle>AI Model Preference</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <Select
                  value={user?.preferred_ai_model || 'gpt-4'}
                  onValueChange={(value) => updateUserMutation.mutate({ preferred_ai_model: value })}
                >
                  <SelectTrigger className="bg-gray-900 border-gray-700 w-64">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    <SelectItem value="gpt-4">GPT-4</SelectItem>
                    <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
                    <SelectItem value="claude-3-opus">Claude 3 Opus</SelectItem>
                    <SelectItem value="claude-3-sonnet">Claude 3 Sonnet</SelectItem>
                    <SelectItem value="generic">Generic</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-gray-400">Default AI model for prompt generation</p>
              </div>
            </CardContent>
          </Card>

          {/* Prompt Templates */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Prompt Templates</CardTitle>
                <div className="flex gap-2">
                  <Link to={createPageUrl('PromptAnalytics')}>
                    <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-700 bg-gray-800">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      View Analytics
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
                    <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-3xl">
                    <DialogHeader>
                      <DialogTitle className="text-white">{editingTemplate ? 'Edit Template' : 'Create New Template'}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block text-white">Template Name</label>
                        <Input
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g., Build Page for Base44"
                          required
                          className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium mb-2 block text-white">Target Tool</label>
                          <Select value={formData.target_tool} onValueChange={(value) => setFormData({ ...formData, target_tool: value })}>
                            <SelectTrigger className="bg-gray-900 border-gray-700">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-800 border-gray-700">
                              <SelectItem value="base44">Base44</SelectItem>
                              <SelectItem value="claude">Claude</SelectItem>
                              <SelectItem value="chatgpt">ChatGPT</SelectItem>
                              <SelectItem value="generic">Generic</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block text-white">Use Case</label>
                          <Select value={formData.use_case} onValueChange={(value) => setFormData({ ...formData, use_case: value })}>
                            <SelectTrigger className="bg-gray-900 border-gray-700">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-800 border-gray-700">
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
                        <label className="text-sm font-medium mb-2 block text-white">Template Body</label>
                        <Textarea
                          value={formData.template_body}
                          onChange={(e) => setFormData({ ...formData, template_body: e.target.value })}
                          placeholder="Use placeholders like {{project_name}}, {{task_title}}, {{task_description}}, {{mvp_context}}"
                          className="bg-gray-900 border-gray-700 text-white placeholder-gray-400 min-h-[300px] font-mono text-sm"
                          required
                        />
                        <p className="text-xs text-gray-400 mt-2">
                          Available placeholders: {'{'}{'{'} project_name{'}'}{'}'}, {'{'}{'{'} project_description{'}'}{'}'}, {'{'}{'{'} task_title{'}'}{'}'}, {'{'}{'{'} task_description{'}'}{'}'}, {'{'}{'{'} mvp_context{'}'}{'}'}, {'{'}{'{'} target_tool{'}'}{'}'}
                        </p>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" className="border-gray-600 text-white hover:bg-gray-700 bg-gray-800" onClick={() => setDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
                          {editingTemplate ? 'Update' : 'Create'}
                        </Button>
                      </div>
                    </form>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {templates.length === 0 ? (
                  <p className="text-gray-400 text-sm">No templates yet. Create your first one!</p>
                ) : (
                  templates.map((template) => (
                    <div key={template.id} className="p-4 bg-gray-900/50 rounded-lg border border-gray-700">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold">{template.name}</h3>
                            <span className="text-xs px-2 py-0.5 bg-blue-600/20 text-blue-400 rounded">
                              {template.target_tool}
                            </span>
                            <span className="text-xs px-2 py-0.5 bg-purple-600/20 text-purple-400 rounded">
                              {template.use_case.replace('_', ' ')}
                            </span>
                          </div>
                          <p className="text-sm text-gray-400 line-clamp-2">{template.template_body}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleEdit(template)}
                            className="h-8 w-8 p-0"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => deleteTemplateMutation.mutate(template.id)}
                            className="h-8 w-8 p-0 text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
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