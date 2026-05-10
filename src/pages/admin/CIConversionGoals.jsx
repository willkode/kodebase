import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { ArrowLeft, Plus, Trash2, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import NoIndex from '@/components/seo/NoIndex';

const GOAL_TYPES = ['lead', 'purchase', 'form_submit', 'checkout_start', 'booked_call', 'email_signup', 'product_interest', 'service_interest', 'custom_event'];

const empty = {
  name: '', description: '', goal_type: 'lead',
  target_page_url: '', target_event_name: '', target_event_type: '',
  value: 0, active: true,
};

export default function CIConversionGoals() {
  const { user, isLoadingAuth } = useAuth();
  const qc = useQueryClient();
  const [form, setForm] = useState(empty);

  const { data: goals = [], isLoading } = useQuery({
    queryKey: ['conversion-goals'],
    queryFn: () => base44.entities.ConversionGoal.list('-created_date', 100),
    enabled: user?.role === 'admin',
  });

  const createMut = useMutation({
    mutationFn: (data) => base44.entities.ConversionGoal.create(data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['conversion-goals'] }); setForm(empty); },
  });

  const toggleMut = useMutation({
    mutationFn: ({ id, active }) => base44.entities.ConversionGoal.update(id, { active }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['conversion-goals'] }),
  });

  const deleteMut = useMutation({
    mutationFn: (id) => base44.entities.ConversionGoal.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['conversion-goals'] }),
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
    if (!form.name.trim()) return;
    createMut.mutate({ ...form, value: Number(form.value) || 0 });
  };

  return (
    <div className="bg-[#0a0e17] min-h-screen py-12">
      <NoIndex />
      <div className="container mx-auto px-6">
        <Link to="/admin/conversion-intelligence" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white mb-3">
          <ArrowLeft className="w-4 h-4" /> Back to Conversion Intelligence
        </Link>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3 mb-6">
          <span className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
            <Target className="w-5 h-5 text-red-400" />
          </span>
          Conversion Goals
        </h1>

        {/* New goal form */}
        <form onSubmit={submit} className="bg-[#161b22] border border-gray-800 rounded-xl p-5 mb-8 grid md:grid-cols-2 gap-3">
          <Input label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
          <Select label="Goal Type" value={form.goal_type} onChange={(v) => setForm({ ...form, goal_type: v })} options={GOAL_TYPES} />
          <Input label="Target Page Path" placeholder="/services/kode-sessions" value={form.target_page_url} onChange={(v) => setForm({ ...form, target_page_url: v })} />
          <Input label="Target Event Type" placeholder="form_submit / cta_click" value={form.target_event_type} onChange={(v) => setForm({ ...form, target_event_type: v })} />
          <Input label="Target Event Name (contains)" placeholder="book a call" value={form.target_event_name} onChange={(v) => setForm({ ...form, target_event_name: v })} />
          <Input label="Value ($)" type="number" value={form.value} onChange={(v) => setForm({ ...form, value: v })} />
          <div className="md:col-span-2">
            <Input label="Description" value={form.description} onChange={(v) => setForm({ ...form, description: v })} />
          </div>
          <div className="md:col-span-2 flex justify-end">
            <Button type="submit" disabled={createMut.isPending} className="bg-red-600 hover:bg-red-700 text-white">
              <Plus className="w-4 h-4 mr-2" /> Add Goal
            </Button>
          </div>
        </form>

        {/* Goals list */}
        <div className="bg-[#161b22] border border-gray-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#0d1117]">
                <tr className="text-left text-gray-400 border-b border-gray-800">
                  <th className="py-3 px-4 font-semibold">Name</th>
                  <th className="py-3 px-3 font-semibold">Type</th>
                  <th className="py-3 px-3 font-semibold">Match</th>
                  <th className="py-3 px-3 font-semibold text-right">Value</th>
                  <th className="py-3 px-3 font-semibold">Status</th>
                  <th className="py-3 px-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {isLoading && <tr><td colSpan="6" className="py-8 text-center text-gray-500">Loading…</td></tr>}
                {!isLoading && goals.length === 0 && <tr><td colSpan="6" className="py-8 text-center text-gray-500">No goals defined yet.</td></tr>}
                {!isLoading && goals.map((g) => (
                  <tr key={g.id} className="border-b border-gray-800/60">
                    <td className="py-2.5 px-4 text-white">{g.name}<div className="text-gray-500 text-xs">{g.description}</div></td>
                    <td className="py-2.5 px-3 text-gray-300 text-xs uppercase">{g.goal_type}</td>
                    <td className="py-2.5 px-3 text-gray-400 text-xs">
                      {[g.target_page_url, g.target_event_type, g.target_event_name].filter(Boolean).join(' · ') || '—'}
                    </td>
                    <td className="py-2.5 px-3 text-right text-white tabular-nums">${g.value || 0}</td>
                    <td className="py-2.5 px-3">
                      <button
                        onClick={() => toggleMut.mutate({ id: g.id, active: !g.active })}
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${g.active ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' : 'bg-gray-800 text-gray-400 border-gray-700'}`}
                      >
                        {g.active ? 'Active' : 'Paused'}
                      </button>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        onClick={() => { if (confirm(`Delete goal "${g.name}"?`)) deleteMut.mutate(g.id); }}
                        className="text-gray-400 hover:text-red-400 p-1"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input({ label, value, onChange, type = 'text', placeholder, required }) {
  return (
    <label className="block">
      <span className="text-xs text-gray-400 uppercase tracking-wider mb-1 block">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full bg-[#0d1117] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
      />
    </label>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <label className="block">
      <span className="text-xs text-gray-400 uppercase tracking-wider mb-1 block">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-[#0d1117] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-red-500"
      >
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}