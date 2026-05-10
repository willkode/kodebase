import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { ArrowLeft, Plus, Trash2, GitBranch, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import NoIndex from '@/components/seo/NoIndex';

const MATCH_TYPES = ['page_path', 'page_path_prefix', 'event_type', 'event_name'];

export default function CIFunnels() {
  const { user, isLoadingAuth } = useAuth();
  const qc = useQueryClient();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [steps, setSteps] = useState([
    { label: 'Landing', match_type: 'page_path', value: '/' },
    { label: 'Goal', match_type: 'event_type', value: 'form_submit' },
  ]);
  const [activeId, setActiveId] = useState(null);
  const [days, setDays] = useState(30);

  const { data: funnels = [] } = useQuery({
    queryKey: ['funnels'],
    queryFn: () => base44.entities.FunnelDefinition.list('-created_date', 100),
    enabled: user?.role === 'admin',
  });

  const { data: result, isFetching: running, refetch } = useQuery({
    queryKey: ['funnel-result', activeId, days],
    queryFn: async () => {
      const res = await base44.functions.invoke('getFunnelAnalysis', { funnel_id: activeId, days });
      return res.data;
    },
    enabled: !!activeId,
  });

  const createMut = useMutation({
    mutationFn: (data) => base44.entities.FunnelDefinition.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['funnels'] });
      setName(''); setDescription('');
    },
  });
  const deleteMut = useMutation({
    mutationFn: (id) => base44.entities.FunnelDefinition.delete(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['funnels'] }); setActiveId(null); },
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

  const addStep = () => setSteps([...steps, { label: '', match_type: 'page_path', value: '' }]);
  const removeStep = (i) => setSteps(steps.filter((_, idx) => idx !== i));
  const updateStep = (i, key, val) => setSteps(steps.map((s, idx) => idx === i ? { ...s, [key]: val } : s));

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim() || steps.length < 2) return;
    createMut.mutate({ name, description, steps, active: true });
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
            <GitBranch className="w-5 h-5 text-red-400" />
          </span>
          Funnel Analysis
        </h1>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Builder */}
          <form onSubmit={submit} className="bg-[#161b22] border border-gray-800 rounded-xl p-5 space-y-4">
            <h2 className="text-white font-semibold">Create Funnel</h2>
            <Input label="Name" value={name} onChange={setName} required placeholder="Homepage → Service → Lead" />
            <Input label="Description" value={description} onChange={setDescription} />

            <div>
              <span className="text-xs text-gray-400 uppercase tracking-wider mb-2 block">Steps</span>
              <div className="space-y-2">
                {steps.map((s, i) => (
                  <div key={i} className="grid grid-cols-12 gap-2">
                    <input
                      placeholder="Label"
                      value={s.label}
                      onChange={(e) => updateStep(i, 'label', e.target.value)}
                      className="col-span-3 bg-[#0d1117] border border-gray-700 rounded-lg px-2 py-2 text-sm text-white"
                    />
                    <select
                      value={s.match_type}
                      onChange={(e) => updateStep(i, 'match_type', e.target.value)}
                      className="col-span-4 bg-[#0d1117] border border-gray-700 rounded-lg px-2 py-2 text-sm text-white"
                    >
                      {MATCH_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <input
                      placeholder="value (e.g. /services or form_submit)"
                      value={s.value}
                      onChange={(e) => updateStep(i, 'value', e.target.value)}
                      className="col-span-4 bg-[#0d1117] border border-gray-700 rounded-lg px-2 py-2 text-sm text-white"
                    />
                    <button type="button" onClick={() => removeStep(i)} className="col-span-1 text-gray-400 hover:text-red-400" aria-label="Remove step">
                      <Trash2 className="w-4 h-4 mx-auto" />
                    </button>
                  </div>
                ))}
              </div>
              <button type="button" onClick={addStep} className="mt-2 text-xs text-red-400 hover:text-red-300 flex items-center gap-1">
                <Plus className="w-3 h-3" /> Add step
              </button>
            </div>

            <div className="flex justify-end">
              <Button type="submit" disabled={createMut.isPending} className="bg-red-600 hover:bg-red-700 text-white">
                Save Funnel
              </Button>
            </div>
          </form>

          {/* Funnels list + run */}
          <div className="bg-[#161b22] border border-gray-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold">Saved Funnels</h2>
              <select
                value={days}
                onChange={(e) => setDays(parseInt(e.target.value, 10))}
                className="bg-[#0d1117] border border-gray-700 rounded-lg px-2 py-1 text-xs text-white"
              >
                {[7, 30, 90].map((d) => <option key={d} value={d}>{d}d</option>)}
              </select>
            </div>

            {funnels.length === 0 && <p className="text-gray-500 text-sm">No funnels yet. Build one on the left.</p>}
            <ul className="space-y-2">
              {funnels.map((f) => (
                <li key={f.id} className={`border rounded-lg p-3 ${activeId === f.id ? 'border-red-500/50 bg-red-500/5' : 'border-gray-800'}`}>
                  <div className="flex items-center justify-between">
                    <div className="min-w-0">
                      <div className="text-white font-medium truncate">{f.name}</div>
                      <div className="text-gray-500 text-xs truncate">{f.steps?.length || 0} steps</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        onClick={() => { setActiveId(f.id); setTimeout(() => refetch(), 0); }}
                        className="bg-red-600 hover:bg-red-700 text-white h-8 px-3 text-xs"
                      >
                        <Play className="w-3 h-3 mr-1" /> Analyze
                      </Button>
                      <button onClick={() => { if (confirm(`Delete "${f.name}"?`)) deleteMut.mutate(f.id); }} className="text-gray-400 hover:text-red-400 p-1">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Result */}
        {activeId && (
          <div className="mt-6 bg-[#161b22] border border-gray-800 rounded-xl p-5">
            <h2 className="text-white font-semibold mb-4">{result?.funnel?.name || 'Funnel'} — Last {days}d</h2>
            {running && <p className="text-gray-500 text-sm">Running…</p>}
            {!running && result && (
              <>
                <div className="grid sm:grid-cols-3 gap-3 mb-5">
                  <Stat label="Started" value={result.total_users_started} />
                  <Stat label="Completed" value={result.total_users_completed} />
                  <Stat label="Completion Rate" value={`${result.completion_rate}%`} />
                </div>

                <div className="space-y-2">
                  {(result.steps || []).map((s) => (
                    <div key={s.index} className="flex items-center justify-between bg-[#0d1117] border border-gray-800 rounded-lg p-3">
                      <div className="min-w-0">
                        <div className="text-white text-sm font-medium">{s.label}</div>
                        <div className="text-gray-500 text-xs">{s.match_type}: {s.value}</div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-white tabular-nums text-sm">{s.users_reached}</span>
                        <span className={`text-xs tabular-nums ${s.dropoff_from_previous > 50 ? 'text-red-400' : 'text-gray-400'}`}>
                          {s.index === 0 ? '—' : `-${s.dropoff_from_previous}%`}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {result.biggest_dropoff && (
                  <div className="mt-4 text-sm text-gray-300">
                    Biggest drop-off: <span className="text-white font-semibold">{result.biggest_dropoff.label}</span> (-{result.biggest_dropoff.dropoff}%)
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-[#0d1117] border border-gray-800 rounded-lg p-3">
      <div className="text-xs text-gray-400 uppercase tracking-wider">{label}</div>
      <div className="text-xl font-bold text-white tabular-nums mt-1">{value}</div>
    </div>
  );
}

function Input({ label, value, onChange, required, placeholder }) {
  return (
    <label className="block">
      <span className="text-xs text-gray-400 uppercase tracking-wider mb-1 block">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
        className="w-full bg-[#0d1117] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
      />
    </label>
  );
}