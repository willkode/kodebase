import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sparkles, Loader2, AlertTriangle, ArrowRight, ArrowLeft, Check } from 'lucide-react';

const TIMELINES = ['1 week', '2 weeks', '1 month', '3 months'];

export default function PlanWithAIModal({ open, onClose, onSaved }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1=form, 2=preview, 3=saved
  const [form, setForm] = useState({
    problem: '',
    target_user: '',
    must_dos: ['', '', ''],
    platform: 'Base44',
    timeline: '1 month',
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState(null);
  const [savedProject, setSavedProject] = useState(null);

  const reset = () => {
    setStep(1);
    setForm({ problem: '', target_user: '', must_dos: ['', '', ''], platform: 'Base44', timeline: '1 month' });
    setPreview(null);
    setSavedProject(null);
    setError('');
  };

  const handleClose = () => {
    onClose();
    setTimeout(reset, 200);
  };

  const handleGenerate = async (e) => {
    e?.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await base44.functions.invoke('aiPlanMvp', {
        mode: 'preview',
        problem: form.problem,
        target_user: form.target_user,
        must_dos: form.must_dos.filter((m) => m.trim()),
        platform: form.platform,
        timeline: form.timeline,
      });
      if (res?.data?.ok === false) {
        setError(res.data.error || 'Could not generate plan.');
      } else {
        setPreview(res.data);
        setStep(2);
      }
    } catch (err) {
      const status = err?.response?.status;
      if (status === 402) {
        setError(err.response?.data?.error || 'Insufficient credits.');
      } else {
        setError(err.message || 'Something went wrong.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!preview) return;
    setError('');
    setSaving(true);
    try {
      const res = await base44.functions.invoke('aiPlanMvp', { mode: 'save', preview });
      if (res?.data?.error) {
        setError(res.data.error);
      } else {
        setSavedProject(res.data.project);
        setStep(3);
        if (onSaved) onSaved(res.data.project);
      }
    } catch (err) {
      setError(err.message || 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  const updateMustDo = (idx, value) => {
    setForm((f) => {
      const next = [...f.must_dos];
      next[idx] = value;
      return { ...f, must_dos: next };
    });
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent className="bg-[#111827] border-gray-800 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-red-400" />
            Plan with AI
            <span className="ml-auto text-xs font-normal text-gray-400">Step {step} of 3</span>
          </DialogTitle>
        </DialogHeader>

        {/* STEP 1 — INTAKE */}
        {step === 1 && (
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block text-gray-200">
                What problem does your app solve?
              </label>
              <Textarea
                value={form.problem}
                onChange={(e) => setForm({ ...form, problem: e.target.value })}
                rows={3}
                required
                placeholder="e.g. Freelancers waste hours making invoices manually..."
                className="bg-[#0d1117] border-gray-800 text-white"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block text-gray-200">
                Who is your target user?
              </label>
              <Input
                value={form.target_user}
                onChange={(e) => setForm({ ...form, target_user: e.target.value })}
                placeholder="e.g. Solo freelancers and small agencies"
                className="bg-[#0d1117] border-gray-800 text-white"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block text-gray-200">
                Top 3 things users need to do
              </label>
              <div className="space-y-2">
                {[0, 1, 2].map((i) => (
                  <Input
                    key={i}
                    value={form.must_dos[i]}
                    onChange={(e) => updateMustDo(i, e.target.value)}
                    placeholder={`Must-do #${i + 1}`}
                    className="bg-[#0d1117] border-gray-800 text-white"
                  />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block text-gray-200">Platform</label>
                <Input
                  value={form.platform}
                  onChange={(e) => setForm({ ...form, platform: e.target.value })}
                  className="bg-[#0d1117] border-gray-800 text-white"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block text-gray-200">Launch timeline</label>
                <Select value={form.timeline} onValueChange={(v) => setForm({ ...form, timeline: v })}>
                  <SelectTrigger className="bg-[#0d1117] border-gray-800 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#111827] border-gray-800 text-white">
                    {TIMELINES.map((t) => (
                      <SelectItem key={t} value={t} className="text-white">{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                <div>{error}</div>
              </div>
            )}

            <div className="flex items-center justify-between flex-wrap gap-2 pt-2">
              <p className="text-xs text-gray-500">Uses 8 credits per plan.</p>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleClose}
                  className="border-gray-700 text-gray-200 bg-transparent hover:bg-white/5"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={loading || !form.problem.trim()}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  {loading ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Generating...</>
                  ) : (
                    <>Generate Plan <ArrowRight className="w-4 h-4 ml-2" /></>
                  )}
                </Button>
              </div>
            </div>
          </form>
        )}

        {/* STEP 2 — PREVIEW */}
        {step === 2 && preview && (
          <div className="space-y-5">
            <div className="bg-[#0d1117] border border-gray-800 rounded-xl p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-red-300 mb-1">Project</div>
              <h3 className="text-lg font-semibold text-white mb-1">{preview.project.name}</h3>
              <p className="text-sm text-gray-400 mb-2">{preview.project.description}</p>
              <div className="flex gap-2 text-[11px]">
                <span className="bg-gray-800 text-gray-300 px-2 py-0.5 rounded">{preview.project.app_type}</span>
                <span className="bg-gray-800 text-gray-300 px-2 py-0.5 rounded">{preview.project.target_platform}</span>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                Features ({preview.map_items.length})
              </div>
              <div className="space-y-2">
                {preview.map_items.map((m, i) => (
                  <div key={i} className="bg-[#0d1117] border border-gray-800 rounded-lg p-3">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="text-sm font-semibold text-white">{m.title}</div>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-gray-800 text-gray-300 px-2 py-0.5 rounded shrink-0">
                        {m.priority}
                      </span>
                    </div>
                    {m.description && (
                      <p className="text-xs text-gray-400 leading-relaxed">{m.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                Tasks ({preview.tasks.length})
              </div>
              <div className="space-y-2">
                {preview.tasks.map((t, i) => (
                  <div key={i} className="bg-[#0d1117] border border-gray-800 rounded-lg p-3">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="text-sm font-medium text-white">{t.title}</div>
                      <div className="flex gap-1 shrink-0">
                        <span className="text-[10px] font-bold uppercase bg-gray-800 text-gray-300 px-1.5 py-0.5 rounded">
                          {t.category}
                        </span>
                        <span className="text-[10px] font-bold uppercase bg-gray-800 text-gray-300 px-1.5 py-0.5 rounded">
                          {t.complexity}
                        </span>
                      </div>
                    </div>
                    {t.description && (
                      <p className="text-xs text-gray-400 leading-relaxed">{t.description}</p>
                    )}
                    {t.map_item_title && (
                      <div className="text-[11px] text-gray-500 mt-1">↳ {t.map_item_title}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                <div>{error}</div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(1)}
                className="border-gray-700 text-gray-200 bg-transparent hover:bg-white/5"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Edit before saving
              </Button>
              <Button
                onClick={handleSave}
                disabled={saving}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                {saving ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...</>
                ) : (
                  <>Looks good — save it <Check className="w-4 h-4 ml-2" /></>
                )}
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3 — SAVED */}
        {step === 3 && savedProject && (
          <div className="text-center py-6 space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-green-500/15 border border-green-500/40 flex items-center justify-center">
              <Check className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-1">Your MVP plan is saved.</h3>
              <p className="text-sm text-gray-400">
                "{savedProject.name}" is ready in your projects with all map items and tasks.
              </p>
            </div>
            <div className="flex justify-center gap-2 pt-2">
              <Button
                variant="outline"
                onClick={handleClose}
                className="border-gray-700 text-gray-200 bg-transparent hover:bg-white/5"
              >
                Close
              </Button>
              <Button
                onClick={() => {
                  handleClose();
                  navigate(createPageUrl('ProjectOverview') + `?id=${savedProject.id}`);
                }}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Open Project
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}