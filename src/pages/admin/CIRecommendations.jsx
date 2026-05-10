import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import {
  ArrowLeft, Sparkles, Lightbulb, Loader2, RefreshCw,
  AlertTriangle, CheckCircle2, X, ChevronRight, Eye, Hammer, XCircle, ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import NoIndex from '@/components/seo/NoIndex';

const PRIORITY_STYLES = {
  urgent: 'bg-red-500/15 text-red-300 border-red-500/40',
  high: 'bg-orange-500/15 text-orange-300 border-orange-500/40',
  medium: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  low: 'bg-gray-500/15 text-gray-300 border-gray-500/40',
};
const PRIORITY_RANK = { urgent: 4, high: 3, medium: 2, low: 1 };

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
  const [statusFilter, setStatusFilter] = useState('open'); // 'open' = new+ack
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

  const quickStatusMut = useMutation({
    mutationFn: ({ id, status }) => base44.functions.invoke('updateRecommendationStatus', { id, status }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['ci-recommendations'] }),
  });

  const counts = useMemo(() => {
    const c = { urgent: 0, high: 0, medium: 0, low: 0, open: 0, total: recs.length };
    for (const r of recs) {
      if (['new', 'acknowledged'].includes(r.status)) {
        c.open += 1;
        c[r.priority] = (c[r.priority] || 0) + 1;
      }
    }
    return c;
  }, [recs]);

  const filtered = useMemo(() => {
    const list = recs.filter((r) => {
      if (statusFilter === 'open' && !['new', 'acknowledged'].includes(r.status)) return false;
      if (statusFilter !== 'open' && statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (priorityFilter !== 'all' && r.priority !== priorityFilter) return false;
      return true;
    });
    list.sort((a, b) => (PRIORITY_RANK[b.priority] || 0) - (PRIORITY_RANK[a.priority] || 0));
    return list;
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
      <NoIndex />
      <div className="container mx-auto px-6">
        {/* Header */}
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
              Specific, evidence-based, business-aware suggestions to improve conversion.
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

        {/* Summary stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
          <StatCard label="Open" value={counts.open} tone="blue" />
          <StatCard label="Urgent" value={counts.urgent || 0} tone="red" />
          <StatCard label="High" value={counts.high || 0} tone="orange" />
          <StatCard label="Medium" value={counts.medium || 0} tone="amber" />
          <StatCard label="Total" value={counts.total} tone="gray" />
        </div>

        {/* Generation feedback */}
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
              Created {generateMut.data.data.created} new recommendations.{' '}
              {generateMut.data.data.duplicates_skipped > 0 &&
                <span className="text-emerald-300/80">({generateMut.data.data.duplicates_skipped} duplicate{generateMut.data.data.duplicates_skipped === 1 ? '' : 's'} merged or skipped.)</span>}
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-4">
          <FilterGroup
            value={statusFilter}
            onChange={setStatusFilter}
            options={['open', 'all', ...STATUSES]}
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
              <p className="text-gray-300 text-sm font-medium mb-1">No recommendations match these filters.</p>
              <p className="text-gray-500 text-sm">
                Click <span className="text-white font-semibold">Generate Recommendations</span> to run a new analysis.
              </p>
            </div>
          )}
          {!isLoading && filtered.map((r) => (
            <RecCard
              key={r.id}
              rec={r}
              onOpen={() => setOpenId(r.id)}
              onQuickStatus={(status) => quickStatusMut.mutate({ id: r.id, status })}
              quickPending={quickStatusMut.isPending && quickStatusMut.variables?.id === r.id}
            />
          ))}
        </div>
      </div>

      {open && <RecDrawer rec={open} onClose={() => setOpenId(null)} qc={qc} />}
    </div>
  );
}

/* ---------------- Sub-components ---------------- */

function StatCard({ label, value, tone }) {
  const toneCls = {
    blue: 'border-blue-500/30 text-blue-300',
    red: 'border-red-500/30 text-red-300',
    orange: 'border-orange-500/30 text-orange-300',
    amber: 'border-amber-500/30 text-amber-300',
    gray: 'border-gray-700 text-gray-300',
  }[tone] || 'border-gray-700 text-gray-300';
  return (
    <div className={`bg-[#161b22] border ${toneCls} rounded-xl p-3`}>
      <div className="text-[10px] uppercase tracking-wider text-gray-400 mb-1">{label}</div>
      <div className="text-xl font-bold text-white tabular-nums">{value}</div>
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

function RecCard({ rec, onOpen, onQuickStatus, quickPending }) {
  const isOpen = ['new', 'acknowledged'].includes(rec.status);
  return (
    <div className="bg-[#161b22] border border-gray-800 rounded-xl p-5 hover:border-red-500/40 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <button onClick={onOpen} className="text-left flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${PRIORITY_STYLES[rec.priority] || PRIORITY_STYLES.medium}`}>
              {rec.priority}
            </span>
            <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${STATUS_STYLES[rec.status] || STATUS_STYLES.new}`}>
              {rec.status?.replace('_', ' ')}
            </span>
            <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400">
              {rec.category?.replace('_', ' ')}
            </span>
            {rec.target_page_path && (
              <span className="text-[11px] text-gray-400 bg-[#0d1117] border border-gray-800 rounded px-2 py-0.5 truncate max-w-[260px]">
                {rec.target_page_path}
              </span>
            )}
            {rec.merged_from_count > 1 && (
              <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-2 py-0.5">
                Merged ×{rec.merged_from_count}
              </span>
            )}
          </div>
          <h3 className="text-white font-semibold mb-1">{rec.title}</h3>
          {rec.next_action && (
            <p className="text-emerald-300 text-sm font-medium mb-1 flex items-start gap-1.5">
              <ArrowRight className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
              <span>{rec.next_action}</span>
            </p>
          )}
          <p className="text-gray-400 text-sm line-clamp-2">{rec.summary}</p>
          {rec.supports_offer && (
            <p className="text-gray-500 text-xs mt-2">Supports: <span className="text-gray-300">{rec.supports_offer}</span></p>
          )}
        </button>

        <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
          <button onClick={onOpen} className="text-gray-400 hover:text-white p-1" aria-label="View">
            <Eye className="w-4 h-4" />
          </button>
          {isOpen && (
            <>
              <button
                onClick={() => onQuickStatus('in_progress')}
                disabled={quickPending}
                className="text-amber-300 hover:text-amber-200 p-1"
                title="Mark in progress"
                aria-label="Mark in progress"
              >
                <Hammer className="w-4 h-4" />
              </button>
              <button
                onClick={() => onQuickStatus('implemented')}
                disabled={quickPending}
                className="text-emerald-300 hover:text-emerald-200 p-1"
                title="Mark implemented"
                aria-label="Mark implemented"
              >
                <CheckCircle2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onQuickStatus('dismissed')}
                disabled={quickPending}
                className="text-gray-400 hover:text-red-300 p-1"
                title="Dismiss"
                aria-label="Dismiss"
              >
                <XCircle className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>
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
            <h2 className="text-white font-semibold">{rec.title}</h2>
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

          {rec.next_action && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
              <div className="text-[10px] uppercase tracking-wider font-bold text-emerald-300 mb-1">Next action</div>
              <p className="text-white text-sm font-medium">{rec.next_action}</p>
            </div>
          )}

          <Block title="Summary"><p className="text-gray-300 text-sm leading-relaxed">{rec.summary}</p></Block>

          <Grid>
            {rec.user_behavior && <Field title="Observed user behavior" value={rec.user_behavior} />}
            {rec.conversion_problem && <Field title="Likely conversion problem" value={rec.conversion_problem} />}
            {rec.suggested_fix && <Field title="Suggested fix" value={rec.suggested_fix} />}
            {rec.why_it_helps && <Field title="Why this should help" value={rec.why_it_helps} />}
            {rec.supports_offer && <Field title="Supports offer" value={rec.supports_offer} />}
          </Grid>

          {rec.evidence?.length > 0 && (
            <Block title="Evidence">
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-300">
                {rec.evidence.map((e, i) => <li key={i}>{e}</li>)}
              </ul>
            </Block>
          )}

          {rec.suggested_actions?.length > 0 && (
            <Block title="Suggested actions">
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

          <Block title="Admin notes">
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

function Grid({ children }) {
  return <div className="grid grid-cols-1 gap-3">{children}</div>;
}

function Field({ title, value }) {
  return (
    <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4">
      <div className="text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">{title}</div>
      <p className="text-gray-200 text-sm leading-relaxed">{value}</p>
    </div>
  );
}