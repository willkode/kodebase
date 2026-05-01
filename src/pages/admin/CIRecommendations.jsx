import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import {
  ArrowLeft, Sparkles, Lightbulb, Loader2, RefreshCw,
  AlertTriangle, CheckCircle2, X, ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const PRIORITY_STYLES = {
  urgent: 'bg-red-500/15 text-red-300 border-red-500/40',
  high: 'bg-orange-500/15 text-orange-300 border-orange-500/40',
  medium: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  low: 'bg-gray-500/15 text-gray-300 border-gray-500/40',
};

const STATUS_STYLES = {
  new: 'bg-blue-500/15 text-blue-300 border-blue-500/40',
  acknowledged: 'bg-purple-500/15 text-purple-300 border-purple-500/40',
  in_progress: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  implemented: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  dismissed: 'bg-gray-500/15 text-gray-300 border-gray-500/40',
};

const STATUSES = ['new', 'acknowledged', 'in_progress', 'implemented', 'dismissed'];

export default function CIRecommendations() {
  const { user, isLoadingAuth } = useAuth();
  const qc = useQueryClient();
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [openId, setOpenId] = useState(null);
  const [days, setDays] = useState(7);

  const { data: recs = [], isLoading } = useQuery({
    queryKey: ['ci-recommendations'],
    queryFn: () => base44.entities.CIRecommendation.list('-created_date', 200),
    enabled: user?.role === 'admin',
  });

  const generateMut = useMutation({
    mutationFn: () => base44.functions.invoke('generateConversionRecommendations', { days }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['ci-recommendations'] }),
  });

  const filtered = useMemo(() => {
    return recs.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (priorityFilter !== 'all' && r.priority !== priorityFilter) return false;
      return true;
    });
  }, [recs, statusFilter, priorityFilter]);

  const open = openId ? recs.find((r) => r.id === openId) : null;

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

  return (
    <div className="bg-[#0a0e17] min-h-screen py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <Link to="/admin/conversion-intelligence" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white mb-3">
              <ArrowLeft className="w-4 h-4" /> Back to Conversion Intelligence
            </Link>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <span className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-red-400" />
              </span>
              AI Recommendations
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              {filtered.length} of {recs.length} recommendations shown.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={days}
              onChange={(e) => setDays(parseInt(e.target.value, 10))}
              className="bg-[#161b22] border border-gray-800 rounded-lg px-3 py-2 text-sm text-white"
            >
              {[7, 14, 30, 60].map((d) => <option key={d} value={d}>{d}d window</option>)}
            </select>
            <Button
              onClick={() => generateMut.mutate()}
              disabled={generateMut.isPending}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {generateMut.isPending
                ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Analyzing…</>
                : <><Sparkles className="w-4 h-4 mr-2" /> Generate Recommendations</>}
            </Button>
          </div>
        </div>

        {generateMut.data?.data?.reason === 'not_enough_data' && (
          <div className="bg-[#161b22] border border-amber-500/30 rounded-xl p-4 mb-6 flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5" />
            <div className="text-sm text-amber-200">
              Not enough data yet for the selected window. Let traffic accumulate or widen the window.
            </div>
          </div>
        )}

        {generateMut.data?.data?.created > 0 && (
          <div className="bg-[#161b22] border border-emerald-500/30 rounded-xl p-4 mb-6 flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5" />
            <div className="text-sm text-emerald-200">
              Created {generateMut.data.data.created} new recommendations from the last {generateMut.data.data.window_days} days.
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-4">
          <FilterGroup
            value={statusFilter}
            onChange={setStatusFilter}
            options={['all', ...STATUSES]}
            label="Status"
          />
          <FilterGroup
            value={priorityFilter}
            onChange={setPriorityFilter}
            options={['all', 'urgent', 'high', 'medium', 'low']}
            label="Priority"
          />
        </div>

        {/* List */}
        <div className="space-y-3">
          {isLoading && (
            <div className="bg-[#161b22] border border-gray-800 rounded-xl p-8 text-center text-gray-500">
              Loading…
            </div>
          )}
          {!isLoading && filtered.length === 0 && (
            <div className="bg-[#161b22] border border-gray-800 rounded-xl p-8 text-center">
              <Lightbulb className="w-8 h-8 text-gray-500 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">
                No recommendations yet. Click <span className="text-white font-semibold">Generate Recommendations</span> to run an analysis.
              </p>
            </div>
          )}
          {!isLoading && filtered.map((r) => (
            <button
              key={r.id}
              onClick={() => setOpenId(r.id)}
              className="w-full text-left bg-[#161b22] border border-gray-800 rounded-xl p-5 hover:border-red-500/40 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${PRIORITY_STYLES[r.priority] || PRIORITY_STYLES.medium}`}>
                      {r.priority}
                    </span>
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${STATUS_STYLES[r.status] || STATUS_STYLES.new}`}>
                      {r.status?.replace('_', ' ')}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400">
                      {r.category?.replace('_', ' ')}
                    </span>
                    {r.target_page_path && (
                      <span className="text-[10px] text-gray-500 truncate max-w-[260px]">{r.target_page_path}</span>
                    )}
                  </div>
                  <h3 className="text-white font-semibold mb-1">{r.title}</h3>
                  <p className="text-gray-400 text-sm line-clamp-2">{r.summary}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-500 flex-shrink-0 mt-1" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {open && <RecDrawer rec={open} onClose={() => setOpenId(null)} qc={qc} />}
    </div>
  );
}

function FilterGroup({ value, onChange, options, label }) {
  return (
    <div className="flex items-center gap-1 bg-[#161b22] border border-gray-800 rounded-lg p-1">
      <span className="text-[10px] uppercase tracking-wider text-gray-500 px-2">{label}</span>
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
            value === o ? 'bg-red-600 text-white' : 'text-gray-300 hover:text-white'
          }`}
        >
          {o.replace('_', ' ')}
        </button>
      ))}
    </div>
  );
}

function RecDrawer({ rec, onClose, qc }) {
  const [status, setStatus] = useState(rec.status || 'new');
  const [notes, setNotes] = useState(rec.admin_notes || '');

  const saveMut = useMutation({
    mutationFn: () => base44.functions.invoke('updateRecommendationStatus', {
      id: rec.id, status, admin_notes: notes,
    }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['ci-recommendations'] });
      onClose();
    },
  });

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-black/60" onClick={onClose} />
      <aside className="w-full max-w-xl bg-[#0a0e17] border-l border-gray-800 overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-gray-800">
          <div className="min-w-0">
            <p className="text-xs text-gray-400 uppercase tracking-wider">Recommendation</p>
            <h2 className="text-white font-semibold truncate">{rec.title}</h2>
            {rec.target_page_path && (
              <p className="text-gray-500 text-xs truncate">{rec.target_page_path}</p>
            )}
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white p-2" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          <div className="flex flex-wrap gap-2">
            <Badge label={rec.priority} cls={PRIORITY_STYLES[rec.priority] || PRIORITY_STYLES.medium} />
            <Badge label={`Impact: ${rec.impact_estimate || 'medium'}`} cls="bg-gray-800 text-gray-200 border-gray-700" />
            <Badge label={`Effort: ${rec.effort_estimate || 'medium'}`} cls="bg-gray-800 text-gray-200 border-gray-700" />
            <Badge label={(rec.category || 'general').replace('_', ' ')} cls="bg-gray-800 text-gray-200 border-gray-700" />
          </div>

          <Block title="Summary"><p className="text-gray-300 text-sm leading-relaxed">{rec.summary}</p></Block>

          {rec.evidence?.length > 0 && (
            <Block title="Evidence">
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-300">
                {rec.evidence.map((e, i) => <li key={i}>{e}</li>)}
              </ul>
            </Block>
          )}

          {rec.suggested_actions?.length > 0 && (
            <Block title="Suggested Actions">
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-300">
                {rec.suggested_actions.map((a, i) => <li key={i}>{a}</li>)}
              </ul>
            </Block>
          )}

          <Block title="Status">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full bg-[#0d1117] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white"
            >
              {STATUSES.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
            </select>
          </Block>

          <Block title="Admin Notes">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              placeholder="Add context, decisions, or follow-ups…"
              className="w-full bg-[#0d1117] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500"
            />
          </Block>

          <div className="flex justify-end gap-2">
            <Button onClick={onClose} className="bg-[#161b22] border border-gray-800 hover:bg-[#1a2332] text-white">
              Cancel
            </Button>
            <Button
              onClick={() => saveMut.mutate()}
              disabled={saveMut.isPending}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {saveMut.isPending ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving…</> : <><RefreshCw className="w-4 h-4 mr-2" /> Save</>}
            </Button>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Badge({ label, cls }) {
  return (
    <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${cls}`}>
      {label}
    </span>
  );
}

function Block({ title, children }) {
  return (
    <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4">
      <h3 className="text-white font-semibold text-sm mb-3">{title}</h3>
      {children}
    </div>
  );
}