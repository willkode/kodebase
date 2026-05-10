import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { ArrowLeft, Settings, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import NoIndex from '@/components/seo/NoIndex';

const FREQ = ['weekly', 'biweekly', 'monthly', 'manual'];

export default function CISettingsPage() {
  const { user, isLoadingAuth } = useAuth();
  const qc = useQueryClient();
  const [form, setForm] = useState({
    important_pages: '',
    ignored_pages: '',
    primary_cta_labels: '',
    tracked_products: '',
    tracked_services: '',
    recommendation_frequency: 'weekly',
    notify_email: '',
    notify_on_urgent: true,
  });
  const [saved, setSaved] = useState(false);

  const { data: settingsArr = [] } = useQuery({
    queryKey: ['ci-settings'],
    queryFn: () => base44.entities.CISettings.list('-created_date', 1),
    enabled: user?.role === 'admin',
  });
  const settings = settingsArr[0];

  useEffect(() => {
    if (settings) {
      setForm({
        important_pages: (settings.important_pages || []).join('\n'),
        ignored_pages: (settings.ignored_pages || []).join('\n'),
        primary_cta_labels: (settings.primary_cta_labels || []).join('\n'),
        tracked_products: (settings.tracked_products || []).join('\n'),
        tracked_services: (settings.tracked_services || []).join('\n'),
        recommendation_frequency: settings.recommendation_frequency || 'weekly',
        notify_email: settings.notify_email || '',
        notify_on_urgent: settings.notify_on_urgent !== false,
      });
    }
  }, [settings]);

  const saveMut = useMutation({
    mutationFn: async (payload) => {
      if (settings?.id) return base44.entities.CISettings.update(settings.id, payload);
      return base44.entities.CISettings.create(payload);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['ci-settings'] });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    },
  });

  if (isLoadingAuth) return <div className="bg-[#0a0e17] min-h-screen" />;
  if (!user || user.role !== 'admin') {
    return (
      <div className="bg-[#0a0e17] min-h-screen py-16">
        <div className="container mx-auto px-6">
          <div className="bg-[#161b22] border border-gray-800 rounded-xl p-8 text-center">
            <h1 className="text-xl font-bold text-white">Admin access required</h1>
          </div>
        </div>
      </div>
    );
  }

  const submit = (e) => {
    e.preventDefault();
    const toList = (v) => v.split('\n').map((s) => s.trim()).filter(Boolean);
    saveMut.mutate({
      important_pages: toList(form.important_pages),
      ignored_pages: toList(form.ignored_pages),
      primary_cta_labels: toList(form.primary_cta_labels),
      tracked_products: toList(form.tracked_products),
      tracked_services: toList(form.tracked_services),
      recommendation_frequency: form.recommendation_frequency,
      notify_email: form.notify_email,
      notify_on_urgent: !!form.notify_on_urgent,
    });
  };

  return (
    <div className="bg-[#0a0e17] min-h-screen py-12">
      <NoIndex />
      <div className="container mx-auto px-6 max-w-4xl">
        <Link to="/admin/conversion-intelligence" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white mb-3">
          <ArrowLeft className="w-4 h-4" /> Back to Conversion Intelligence
        </Link>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3 mb-6">
          <span className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
            <Settings className="w-5 h-5 text-red-400" />
          </span>
          Conversion Intelligence Settings
        </h1>

        <form onSubmit={submit} className="bg-[#161b22] border border-gray-800 rounded-xl p-5 space-y-4">
          <Area label="Important Pages (one path per line)" value={form.important_pages} onChange={(v) => setForm({ ...form, important_pages: v })} hint="e.g. /services/kode-sessions" />
          <Area label="Ignored Pages (one path per line)" value={form.ignored_pages} onChange={(v) => setForm({ ...form, ignored_pages: v })} hint="Excluded from analytics aggregations" />
          <Area label="Primary CTA Labels (one per line)" value={form.primary_cta_labels} onChange={(v) => setForm({ ...form, primary_cta_labels: v })} hint="e.g. Get Started, Book a Call" />
          <div className="grid md:grid-cols-2 gap-3">
            <Area label="Tracked Products" value={form.tracked_products} onChange={(v) => setForm({ ...form, tracked_products: v })} />
            <Area label="Tracked Services" value={form.tracked_services} onChange={(v) => setForm({ ...form, tracked_services: v })} />
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs text-gray-400 uppercase tracking-wider mb-1 block">Recommendation Frequency</span>
              <select
                value={form.recommendation_frequency}
                onChange={(e) => setForm({ ...form, recommendation_frequency: e.target.value })}
                className="w-full bg-[#0d1117] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-red-500"
              >
                {FREQ.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-xs text-gray-400 uppercase tracking-wider mb-1 block">Notification Email</span>
              <input
                type="email"
                value={form.notify_email}
                onChange={(e) => setForm({ ...form, notify_email: e.target.value })}
                placeholder="you@example.com"
                className="w-full bg-[#0d1117] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
              />
            </label>
          </div>

          <label className="flex items-center gap-2 text-sm text-gray-300">
            <input
              type="checkbox"
              checked={form.notify_on_urgent}
              onChange={(e) => setForm({ ...form, notify_on_urgent: e.target.checked })}
              className="accent-red-600"
            />
            Notify me when an urgent recommendation is created
          </label>

          <div className="flex items-center justify-end gap-3 pt-2">
            {saved && <span className="text-emerald-400 text-sm">Saved</span>}
            <Button type="submit" disabled={saveMut.isPending} className="bg-red-600 hover:bg-red-700 text-white">
              <Save className="w-4 h-4 mr-2" /> Save Settings
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Area({ label, value, onChange, hint }) {
  return (
    <label className="block">
      <span className="text-xs text-gray-400 uppercase tracking-wider mb-1 block">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        className="w-full bg-[#0d1117] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500 font-mono"
      />
      {hint && <p className="text-gray-500 text-xs mt-1">{hint}</p>}
    </label>
  );
}