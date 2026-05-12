import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Search, Filter, ChevronDown, X, ExternalLink, Archive, CheckCircle2, Clock, AlertCircle, Bug, Lightbulb, MessageSquare, Zap, BarChart3, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import NoIndex from '@/components/seo/NoIndex';
import SupportTriageLauncher from '@/components/agents/launchers/SupportTriageLauncher';

const STATUSES = ['New', 'Under Review', 'Planned', 'In Progress', 'Resolved', 'Rejected', 'Archived'];
const TYPES = ['Bug Report', 'Feature Request', 'General Feedback', 'UI / UX Issue', 'Performance Issue', 'Other'];
const PRIORITIES = ['Low', 'Medium', 'High'];

const STATUS_COLORS = {
  'New': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  'Under Review': 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  'Planned': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  'In Progress': 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  'Resolved': 'bg-green-500/20 text-green-300 border-green-500/30',
  'Rejected': 'bg-red-500/20 text-red-300 border-red-500/30',
  'Archived': 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

const PRIORITY_COLORS = {
  High: 'text-red-400',
  Medium: 'text-yellow-400',
  Low: 'text-gray-400',
};

const TYPE_ICONS = {
  'Bug Report': Bug,
  'Feature Request': Lightbulb,
  'General Feedback': MessageSquare,
  'UI / UX Issue': Zap,
  'Performance Issue': BarChart3,
  'Other': MessageSquare,
};

function StatusBadge({ status }) {
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${STATUS_COLORS[status] || 'bg-gray-700 text-gray-400 border-gray-600'}`}>
      {status}
    </span>
  );
}

function DetailDrawer({ item, onClose, onUpdate }) {
  const [notes, setNotes] = useState(item.admin_notes || '');
  const [status, setStatus] = useState(item.status);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    await onUpdate(item.id, {
      admin_notes: notes,
      status,
      resolved_date: status === 'Resolved' ? new Date().toISOString() : item.resolved_date,
    });
    setSaving(false);
  };

  const Icon = TYPE_ICONS[item.feedback_type] || MessageSquare;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm">
      <div className="bg-[#0d1117] border-l border-gray-800 w-full max-w-xl overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-gray-800 sticky top-0 bg-[#0d1117]">
          <h2 className="text-lg font-bold text-white">Feedback Detail</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white p-1"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-5 space-y-5">
          {/* Subject + type */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Icon className="w-4 h-4 text-red-400" />
              <span className="text-xs text-red-400 font-medium">{item.feedback_type}</span>
              <span className={`text-xs font-bold ml-auto ${PRIORITY_COLORS[item.priority]}`}>{item.priority} Priority</span>
            </div>
            <h3 className="text-xl font-bold text-white">{item.subject}</h3>
          </div>

          {/* Message */}
          <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4">
            <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{item.message}</p>
          </div>

          {/* Attachment */}
          {item.attachment && (
            <div>
              <p className="text-xs text-gray-500 mb-2">Attachment</p>
              <a href={item.attachment} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm">
                <ExternalLink className="w-4 h-4" /> View file
              </a>
            </div>
          )}

          {/* Meta */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-[#161b22] border border-gray-800 rounded-lg p-3">
              <p className="text-gray-500 mb-1">Submitted by</p>
              <p className="text-white font-medium">{item.submitted_by_name || 'Anonymous'}</p>
              <p className="text-gray-400">{item.submitted_by_email}</p>
            </div>
            <div className="bg-[#161b22] border border-gray-800 rounded-lg p-3">
              <p className="text-gray-500 mb-1">Submitted</p>
              <p className="text-white font-medium">{new Date(item.created_date).toLocaleDateString()}</p>
              <p className="text-gray-400">{new Date(item.created_date).toLocaleTimeString()}</p>
            </div>
            <div className="bg-[#161b22] border border-gray-800 rounded-lg p-3 col-span-2">
              <p className="text-gray-500 mb-1">Page / URL</p>
              <p className="text-gray-300 break-all">{item.page_context || '—'}</p>
            </div>
            <div className="bg-[#161b22] border border-gray-800 rounded-lg p-3">
              <p className="text-gray-500 mb-1">Device</p>
              <p className="text-gray-300">{item.device_context || '—'}</p>
            </div>
            <div className="bg-[#161b22] border border-gray-800 rounded-lg p-3">
              <p className="text-gray-500 mb-1">Current Status</p>
              <StatusBadge status={item.status} />
            </div>
          </div>

          {/* Status update */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Update Status</label>
            <div className="relative">
              <select
                value={status}
                onChange={e => setStatus(e.target.value)}
                className="w-full appearance-none bg-[#1a2332] border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 pr-8"
              >
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
            </div>
          </div>

          {/* Admin notes */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Internal Notes</label>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Add internal notes..."
              rows={4}
              className="w-full bg-[#1a2332] border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500 resize-none"
            />
          </div>

          <Button onClick={save} disabled={saving} className="w-full bg-red-600 hover:bg-red-700 text-white">
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function AdminFeedback() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [sort, setSort] = useState('newest');
  const [selected, setSelected] = useState(null);

  const { data: feedback = [], isLoading } = useQuery({
    queryKey: ['feedback-admin'],
    queryFn: () => base44.entities.Feedback.list('-created_date', 200),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Feedback.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feedback-admin'] });
      if (selected) {
        setSelected(prev => prev ? { ...prev, ...updateMutation.variables?.data } : null);
      }
    },
  });

  const handleUpdate = (id, data) => updateMutation.mutateAsync({ id, data });

  const filtered = useMemo(() => {
    let list = feedback.filter(f => !f.is_archived || filterStatus === 'Archived');
    if (filterStatus === 'Archived') list = feedback.filter(f => f.is_archived);
    else if (filterStatus) list = list.filter(f => f.status === filterStatus && !f.is_archived);
    if (filterType) list = list.filter(f => f.feedback_type === filterType);
    if (filterPriority) list = list.filter(f => f.priority === filterPriority);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(f =>
        f.subject?.toLowerCase().includes(q) ||
        f.message?.toLowerCase().includes(q) ||
        f.submitted_by_email?.toLowerCase().includes(q)
      );
    }
    if (sort === 'newest') list = [...list].sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    else if (sort === 'oldest') list = [...list].sort((a, b) => new Date(a.created_date) - new Date(b.created_date));
    else if (sort === 'high_priority') list = [...list].sort((a, b) => ['High','Medium','Low'].indexOf(a.priority) - ['High','Medium','Low'].indexOf(b.priority));
    else if (sort === 'status') list = [...list].sort((a, b) => STATUSES.indexOf(a.status) - STATUSES.indexOf(b.status));
    return list;
  }, [feedback, filterStatus, filterType, filterPriority, search, sort]);

  // Stats
  const total = feedback.filter(f => !f.is_archived).length;
  const newCount = feedback.filter(f => f.status === 'New' && !f.is_archived).length;
  const underReview = feedback.filter(f => f.status === 'Under Review' && !f.is_archived).length;
  const planned = feedback.filter(f => f.status === 'Planned' && !f.is_archived).length;
  const resolved = feedback.filter(f => f.status === 'Resolved').length;
  const highPriority = feedback.filter(f => f.priority === 'High' && !f.is_archived && f.status !== 'Resolved').length;

  const stats = [
    { label: 'Total', value: total, icon: MessageSquare, color: 'text-gray-400' },
    { label: 'New', value: newCount, icon: Clock, color: 'text-blue-400' },
    { label: 'Under Review', value: underReview, icon: RefreshCw, color: 'text-yellow-400' },
    { label: 'Planned', value: planned, icon: Lightbulb, color: 'text-purple-400' },
    { label: 'Resolved', value: resolved, icon: CheckCircle2, color: 'text-green-400' },
    { label: 'High Priority', value: highPriority, icon: AlertCircle, color: 'text-red-400' },
  ];

  return (
    <div className="bg-[#0a0e17] min-h-screen py-10">
      <NoIndex />
      <div className="container mx-auto px-6">
        <h1 className="text-3xl font-bold text-white mb-2">Feedback Management</h1>
        <p className="text-gray-400 text-sm mb-8">Review, sort, and action user-submitted feedback.</p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {stats.map(s => (
            <div key={s.label} className="bg-[#161b22] border border-gray-800 rounded-xl p-4 text-center">
              <s.icon className={`w-5 h-5 mx-auto mb-1 ${s.color}`} />
              <div className="text-2xl font-bold text-white">{s.value}</div>
              <div className="text-xs text-gray-500">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4 mb-6 flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search feedback..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-[#0d1117] border border-gray-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
            />
          </div>

          {[
            { label: 'Status', val: filterStatus, set: setFilterStatus, opts: ['', ...STATUSES] },
            { label: 'Type', val: filterType, set: setFilterType, opts: ['', ...TYPES] },
            { label: 'Priority', val: filterPriority, set: setFilterPriority, opts: ['', ...PRIORITIES] },
            { label: 'Sort', val: sort, set: setSort, opts: [['newest','Newest First'], ['oldest','Oldest First'], ['high_priority','High Priority'], ['status','By Status']] },
          ].map(f => (
            <div key={f.label} className="relative">
              <select
                value={f.val}
                onChange={e => f.set(e.target.value)}
                className="appearance-none bg-[#0d1117] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-red-500 pr-8 min-w-[130px]"
              >
                {f.opts.map(o => Array.isArray(o)
                  ? <option key={o[0]} value={o[0]}>{o[1]}</option>
                  : <option key={o} value={o}>{o || f.label}</option>
                )}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500 pointer-events-none" />
            </div>
          ))}

          {(filterStatus || filterType || filterPriority || search) && (
            <button onClick={() => { setFilterStatus(''); setFilterType(''); setFilterPriority(''); setSearch(''); }} className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors">
              <X className="w-3.5 h-3.5" /> Clear
            </button>
          )}
        </div>

        {/* Table */}
        <div className="bg-[#161b22] border border-gray-800 rounded-xl overflow-hidden">
          {isLoading ? (
            <div className="py-20 text-center text-gray-500 text-sm">Loading feedback...</div>
          ) : filtered.length === 0 ? (
            <div className="py-20 text-center text-gray-500 text-sm">No feedback found</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-800 text-left">
                    {['Subject', 'Type', 'Priority', 'Status', 'Submitted By', 'Date', 'Actions'].map(h => (
                      <th key={h} className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/50">
                  {filtered.map(item => {
                    const Icon = TYPE_ICONS[item.feedback_type] || MessageSquare;
                    return (
                      <tr key={item.id} className="hover:bg-white/3 transition-colors group">
                        <td className="px-4 py-3 max-w-[220px]">
                          <p className="text-white font-medium truncate">{item.subject}</p>
                          {item.admin_notes && <p className="text-xs text-gray-500 truncate mt-0.5">📝 {item.admin_notes}</p>}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            <Icon className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                            <span className="text-gray-400 text-xs">{item.feedback_type}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`text-xs font-bold ${PRIORITY_COLORS[item.priority]}`}>{item.priority}</span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <StatusBadge status={item.status} />
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <p className="text-gray-300 text-xs">{item.submitted_by_name || '—'}</p>
                          <p className="text-gray-500 text-xs">{item.submitted_by_email}</p>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-xs text-gray-400">
                          {new Date(item.created_date).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setSelected(item)}
                              className="text-xs text-red-400 hover:text-red-300 font-medium transition-colors"
                            >
                              View
                            </button>
                            {item.status !== 'Resolved' && (
                              <button
                                onClick={() => handleUpdate(item.id, { status: 'Resolved', resolved_date: new Date().toISOString() })}
                                className="text-xs text-green-400 hover:text-green-300 transition-colors"
                                title="Mark Resolved"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                            {!item.is_archived && (
                              <button
                                onClick={() => handleUpdate(item.id, { is_archived: true, status: 'Archived' })}
                                className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
                                title="Archive"
                              >
                                <Archive className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <p className="text-xs text-gray-600 mt-3">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</p>
      </div>

      {selected && (
        <DetailDrawer
          item={selected}
          onClose={() => setSelected(null)}
          onUpdate={async (id, data) => {
            await handleUpdate(id, data);
            setSelected(prev => ({ ...prev, ...data }));
          }}
        />
      )}
      <SupportTriageLauncher />
    </div>
  );
}