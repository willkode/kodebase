import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import {
  Search, ChevronDown, X, Trophy, CheckCircle2, Hammer, Archive,
  Inbox, Mail, User, Youtube, Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import NoIndex from '@/components/seo/NoIndex';

const STATUSES = ['submitted', 'selected', 'built', 'archived'];

const STATUS_LABELS = {
  submitted: 'Submitted',
  selected: 'Selected',
  built: 'Built',
  archived: 'Archived',
};

const STATUS_COLORS = {
  submitted: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  selected: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  built: 'bg-green-500/20 text-green-300 border-green-500/30',
  archived: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

function StatusBadge({ status }) {
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${STATUS_COLORS[status] || 'bg-gray-700 text-gray-400 border-gray-600'}`}>
      {STATUS_LABELS[status] || status}
    </span>
  );
}

function DetailDrawer({ item, onClose, onUpdate }) {
  const [status, setStatus] = useState(item.status || 'submitted');
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    await onUpdate(item.id, { status });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm">
      <div className="bg-[#0d1117] border-l border-gray-800 w-full max-w-xl overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-gray-800 sticky top-0 bg-[#0d1117]">
          <h2 className="text-lg font-bold text-white">Contest Submission</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-4 h-4 text-red-400" />
              <span className="text-xs text-red-400 font-medium uppercase tracking-wider">Build My App Contest</span>
              <div className="ml-auto"><StatusBadge status={item.status} /></div>
            </div>
            <h3 className="text-xl font-bold text-white">{item.app_name || 'Untitled App Idea'}</h3>
          </div>

          {/* Submitter */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-[#161b22] border border-gray-800 rounded-lg p-3">
              <p className="text-gray-500 mb-1 flex items-center gap-1.5"><User className="w-3 h-3" /> Name</p>
              <p className="text-white font-medium">{item.full_name || '—'}</p>
            </div>
            <div className="bg-[#161b22] border border-gray-800 rounded-lg p-3">
              <p className="text-gray-500 mb-1 flex items-center gap-1.5"><Mail className="w-3 h-3" /> Email</p>
              <a href={`mailto:${item.email}`} className="text-blue-400 hover:text-blue-300 break-all">{item.email}</a>
            </div>
            <div className="bg-[#161b22] border border-gray-800 rounded-lg p-3">
              <p className="text-gray-500 mb-1 flex items-center gap-1.5"><Calendar className="w-3 h-3" /> Submitted</p>
              <p className="text-white font-medium">{new Date(item.created_date).toLocaleDateString()}</p>
              <p className="text-gray-400">{new Date(item.created_date).toLocaleTimeString()}</p>
            </div>
            <div className="bg-[#161b22] border border-gray-800 rounded-lg p-3">
              <p className="text-gray-500 mb-1 flex items-center gap-1.5"><Youtube className="w-3 h-3" /> YouTube Permission</p>
              <p className={`font-medium ${item.youtube_permission ? 'text-green-400' : 'text-red-400'}`}>
                {item.youtube_permission ? 'Granted' : 'Not granted'}
              </p>
            </div>
          </div>

          {/* App idea */}
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">The App Idea</p>
            <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4">
              <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{item.app_idea || '—'}</p>
            </div>
          </div>

          {/* Problem */}
          {item.problem && (
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Problem It Solves</p>
              <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4">
                <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{item.problem}</p>
              </div>
            </div>
          )}

          {/* Target users */}
          {item.target_users && (
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Target Users</p>
              <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4">
                <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{item.target_users}</p>
              </div>
            </div>
          )}

          {/* Why pick */}
          {item.why_pick && (
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Why Pick This Idea</p>
              <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4">
                <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{item.why_pick}</p>
              </div>
            </div>
          )}

          {/* Status update */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Update Status</label>
            <div className="relative">
              <select
                value={status}
                onChange={e => setStatus(e.target.value)}
                className="w-full appearance-none bg-[#1a2332] border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 pr-8"
              >
                {STATUSES.map(s => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
            </div>
          </div>

          <Button onClick={save} disabled={saving} className="w-full bg-red-600 hover:bg-red-700 text-white">
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function AdminContestSubmissions() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [sort, setSort] = useState('newest');
  const [selected, setSelected] = useState(null);

  const { data: submissions = [], isLoading } = useQuery({
    queryKey: ['contest-submissions-admin'],
    queryFn: () => base44.entities.AppIdeaContestSubmission.list('-created_date', 500),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.AppIdeaContestSubmission.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contest-submissions-admin'] });
    },
  });

  const handleUpdate = (id, data) => updateMutation.mutateAsync({ id, data });

  const filtered = useMemo(() => {
    let list = [...submissions];
    if (filterStatus) list = list.filter(s => s.status === filterStatus);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(s =>
        s.full_name?.toLowerCase().includes(q) ||
        s.email?.toLowerCase().includes(q) ||
        s.app_name?.toLowerCase().includes(q) ||
        s.app_idea?.toLowerCase().includes(q)
      );
    }
    if (sort === 'newest') list.sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    else if (sort === 'oldest') list.sort((a, b) => new Date(a.created_date) - new Date(b.created_date));
    return list;
  }, [submissions, filterStatus, search, sort]);

  const total = submissions.length;
  const submittedCount = submissions.filter(s => s.status === 'submitted' || !s.status).length;
  const selectedCount = submissions.filter(s => s.status === 'selected').length;
  const builtCount = submissions.filter(s => s.status === 'built').length;
  const archivedCount = submissions.filter(s => s.status === 'archived').length;

  const stats = [
    { label: 'Total', value: total, icon: Inbox, color: 'text-gray-400' },
    { label: 'Submitted', value: submittedCount, icon: Trophy, color: 'text-blue-400' },
    { label: 'Selected', value: selectedCount, icon: CheckCircle2, color: 'text-yellow-400' },
    { label: 'Built', value: builtCount, icon: Hammer, color: 'text-green-400' },
    { label: 'Archived', value: archivedCount, icon: Archive, color: 'text-gray-500' },
  ];

  return (
    <div className="bg-[#0a0e17] min-h-screen py-10">
      <NoIndex />
      <div className="container mx-auto px-6">
        <h1 className="text-3xl font-bold text-white mb-2">Contest Submissions</h1>
        <p className="text-gray-400 text-sm mb-8">All "Build My App" contest entries.</p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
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
              placeholder="Search by name, email, or idea..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-[#0d1117] border border-gray-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
            />
          </div>

          <div className="relative">
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              className="appearance-none bg-[#0d1117] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-red-500 pr-8 min-w-[140px]"
            >
              <option value="">All Statuses</option>
              {STATUSES.map(s => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="appearance-none bg-[#0d1117] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-red-500 pr-8 min-w-[140px]"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500 pointer-events-none" />
          </div>

          {(filterStatus || search) && (
            <button
              onClick={() => { setFilterStatus(''); setSearch(''); }}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-3.5 h-3.5" /> Clear
            </button>
          )}
        </div>

        {/* Table */}
        <div className="bg-[#161b22] border border-gray-800 rounded-xl overflow-hidden">
          {isLoading ? (
            <div className="py-20 text-center text-gray-500 text-sm">Loading submissions...</div>
          ) : filtered.length === 0 ? (
            <div className="py-20 text-center text-gray-500 text-sm">No submissions found</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-800 text-left">
                    {['App Name', 'Idea', 'Submitter', 'YouTube', 'Status', 'Date', 'Actions'].map(h => (
                      <th key={h} className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/50">
                  {filtered.map(item => (
                    <tr key={item.id} className="hover:bg-white/3 transition-colors">
                      <td className="px-4 py-3 max-w-[180px]">
                        <p className="text-white font-medium truncate">{item.app_name || '—'}</p>
                      </td>
                      <td className="px-4 py-3 max-w-[260px]">
                        <p className="text-gray-300 text-xs truncate">{item.app_idea || '—'}</p>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <p className="text-gray-300 text-xs">{item.full_name || '—'}</p>
                        <p className="text-gray-500 text-xs">{item.email}</p>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {item.youtube_permission ? (
                          <span className="text-green-400 text-xs font-medium">✓ Yes</span>
                        ) : (
                          <span className="text-red-400 text-xs font-medium">✗ No</span>
                        )}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <StatusBadge status={item.status || 'submitted'} />
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-xs text-gray-400">
                        {new Date(item.created_date).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <button
                          onClick={() => setSelected(item)}
                          className="text-xs text-red-400 hover:text-red-300 font-medium transition-colors"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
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
    </div>
  );
}