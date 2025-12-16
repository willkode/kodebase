import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { GitBranch, Plus, Settings, Trash2, Copy, Check, AlertCircle, Webhook, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import toast from "react-hot-toast";

const providerConfig = {
  github_actions: { label: 'GitHub Actions', icon: '🐙', color: 'text-gray-300' },
  gitlab_ci: { label: 'GitLab CI', icon: '🦊', color: 'text-orange-400' },
  jenkins: { label: 'Jenkins', icon: '🔧', color: 'text-red-400' },
  circleci: { label: 'CircleCI', icon: '⚪', color: 'text-green-400' },
  custom_webhook: { label: 'Custom Webhook', icon: '🔗', color: 'text-purple-400' }
};

export function CICDIntegrationPanel({ workspaceId, repoId, isOpen, onClose }) {
  const [showAdd, setShowAdd] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    provider: 'github_actions',
    webhook_url: '',
    trigger_on: ['pull_request'],
    auto_review_enabled: true,
    fail_on_critical: true,
    fail_on_major: false,
    notify_on_complete: true
  });

  const queryClient = useQueryClient();

  const { data: integrations = [], isLoading } = useQuery({
    queryKey: ['cicd-integrations', repoId],
    queryFn: () => base44.entities.CICDIntegration.filter({ repo_id: repoId }),
    enabled: !!repoId && isOpen
  });

  const createMutation = useMutation({
    mutationFn: async (data) => {
      // Generate webhook secret
      const secret = crypto.randomUUID();
      return base44.entities.CICDIntegration.create({
        ...data,
        workspace_id: workspaceId,
        repo_id: repoId,
        webhook_secret: secret
      });
    },
    onSuccess: () => {
      toast.success('CI/CD integration added');
      queryClient.invalidateQueries(['cicd-integrations']);
      setShowAdd(false);
      resetForm();
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.CICDIntegration.update(id, data),
    onSuccess: () => {
      toast.success('Integration updated');
      queryClient.invalidateQueries(['cicd-integrations']);
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.CICDIntegration.delete(id),
    onSuccess: () => {
      toast.success('Integration removed');
      queryClient.invalidateQueries(['cicd-integrations']);
    }
  });

  const resetForm = () => {
    setForm({
      provider: 'github_actions',
      webhook_url: '',
      trigger_on: ['pull_request'],
      auto_review_enabled: true,
      fail_on_critical: true,
      fail_on_major: false,
      notify_on_complete: true
    });
  };

  const copyWebhookUrl = (url) => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success('Webhook URL copied');
  };

  const toggleTrigger = (trigger) => {
    const triggers = form.trigger_on || [];
    if (triggers.includes(trigger)) {
      setForm({ ...form, trigger_on: triggers.filter(t => t !== trigger) });
    } else {
      setForm({ ...form, trigger_on: [...triggers, trigger] });
    }
  };

  // Generate the webhook endpoint URL
  const webhookEndpoint = `${window.location.origin}/api/webhook/code-review/${repoId}`;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#0d1117] border-gray-800 text-white max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-white flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg">
              <GitBranch className="w-5 h-5 text-white" />
            </div>
            CI/CD Integration
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4 space-y-4">
          {/* Webhook URL */}
          <div className="p-4 bg-[#161b22] border border-gray-800 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Webhook className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium text-white">Webhook Endpoint</span>
            </div>
            <div className="flex items-center gap-2">
              <code className="flex-1 text-xs text-gray-300 bg-[#0d1117] p-3 rounded-lg border border-gray-800 overflow-x-auto">
                {webhookEndpoint}
              </code>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyWebhookUrl(webhookEndpoint)}
                className="text-gray-400 hover:text-white"
              >
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Add this URL to your CI/CD pipeline to trigger automatic code reviews
            </p>
          </div>

          {/* Add Integration Button */}
          <Button
            onClick={() => setShowAdd(true)}
            className="w-full bg-[#161b22] border border-gray-700 hover:border-green-500/50 hover:bg-white/5 text-white rounded-xl h-12"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add CI/CD Integration
          </Button>

          {/* Add Form */}
          {showAdd && (
            <div className="p-5 bg-[#161b22] border border-gray-800 rounded-xl space-y-4">
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Provider</label>
                <Select value={form.provider} onValueChange={(v) => setForm({ ...form, provider: v })}>
                  <SelectTrigger className="bg-[#0d1117] border-gray-700 text-white rounded-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#161b22] border-gray-700">
                    {Object.entries(providerConfig).map(([key, config]) => (
                      <SelectItem key={key} value={key} className="text-white">
                        <span className="flex items-center gap-2">
                          <span>{config.icon}</span>
                          {config.label}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">Notification Webhook URL (optional)</label>
                <Input
                  value={form.webhook_url}
                  onChange={(e) => setForm({ ...form, webhook_url: e.target.value })}
                  placeholder="https://your-server.com/webhook"
                  className="bg-[#0d1117] border-gray-700 text-white rounded-lg"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">Trigger On</label>
                <div className="flex flex-wrap gap-2">
                  {['push', 'pull_request', 'manual', 'schedule'].map(trigger => (
                    <button
                      key={trigger}
                      onClick={() => toggleTrigger(trigger)}
                      className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                        (form.trigger_on || []).includes(trigger)
                          ? 'bg-green-500/20 border-green-500/50 text-green-400'
                          : 'bg-[#0d1117] border-gray-700 text-gray-400 hover:border-gray-600'
                      }`}
                    >
                      {trigger.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Auto-review enabled</span>
                  <Switch
                    checked={form.auto_review_enabled}
                    onCheckedChange={(v) => setForm({ ...form, auto_review_enabled: v })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Fail CI on critical issues</span>
                  <Switch
                    checked={form.fail_on_critical}
                    onCheckedChange={(v) => setForm({ ...form, fail_on_critical: v })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Fail CI on major issues</span>
                  <Switch
                    checked={form.fail_on_major}
                    onCheckedChange={(v) => setForm({ ...form, fail_on_major: v })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Notify on complete</span>
                  <Switch
                    checked={form.notify_on_complete}
                    onCheckedChange={(v) => setForm({ ...form, notify_on_complete: v })}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button variant="outline" onClick={() => { setShowAdd(false); resetForm(); }} className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent rounded-lg">
                  Cancel
                </Button>
                <Button onClick={() => createMutation.mutate(form)} className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 rounded-lg">
                  Add Integration
                </Button>
              </div>
            </div>
          )}

          {/* Integrations List */}
          <div className="space-y-3">
            {isLoading ? (
              <div className="text-center py-8 text-gray-400">Loading...</div>
            ) : integrations.length === 0 && !showAdd ? (
              <div className="text-center py-8 text-gray-400">
                <GitBranch className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm">No CI/CD integrations configured</p>
              </div>
            ) : (
              integrations.map(integration => {
                const config = providerConfig[integration.provider] || providerConfig.custom_webhook;
                return (
                  <div key={integration.id} className="p-4 bg-[#161b22] border border-gray-800 rounded-xl">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{config.icon}</span>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-white">{config.label}</h4>
                            <span className={`text-xs px-2 py-0.5 rounded ${
                              integration.status === 'active' ? 'bg-green-500/20 text-green-400' :
                              integration.status === 'paused' ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-red-500/20 text-red-400'
                            }`}>
                              {integration.status}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {(integration.trigger_on || []).map(trigger => (
                              <span key={trigger} className="text-xs px-2 py-0.5 bg-gray-800 text-gray-400 rounded">
                                {trigger}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                            {integration.fail_on_critical && <span className="flex items-center gap-1"><AlertCircle className="w-3 h-3 text-red-400" /> Fail on critical</span>}
                            {integration.auto_review_enabled && <span className="flex items-center gap-1"><Play className="w-3 h-3 text-green-400" /> Auto-review</span>}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => updateMutation.mutate({
                            id: integration.id,
                            data: { status: integration.status === 'active' ? 'paused' : 'active' }
                          })}
                          className="text-gray-400 hover:text-white"
                        >
                          {integration.status === 'active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteMutation.mutate(integration.id)}
                          className="text-gray-400 hover:text-red-400"
                        >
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