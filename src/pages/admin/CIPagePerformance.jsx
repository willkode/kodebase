import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { ArrowLeft, Search, RefreshCw, FileBarChart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageDetailDrawer from '@/components/conversion/PageDetailDrawer';
import CILanguageAnalysis from '@/components/conversion/CILanguageAnalysis';

const RANGES = [
  { label: '7d', days: 7 },
  { label: '30d', days: 30 },
  { label: '90d', days: 90 },
];
const PAGE_TYPES = ['all', 'homepage', 'landing_page', 'service_page', 'product_page', 'pricing_page', 'blog_post', 'resource_page', 'checkout_page', 'contact_page', 'other'];

export default function CIPagePerformance() {
  const { user, isLoadingAuth } = useAuth();
  const [days, setDays] = useState(30);
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');
  const [openPath, setOpenPath] = useState(null);

  const { data, isLoading, refetch, isFetching } = useQuery({
    queryKey: ['page-performance', days],
    queryFn: async () => {
      const res = await base44.functions.invoke('getPagePerformance', { days });
      return res.data;
    },
    enabled: user?.role === 'admin',
    staleTime: 60_000,
  });

  const rows = useMemo(() => {
    let r = data?.rows || [];
    if (filter !== 'all') r = r.filter((p) => p.page_type === filter);
    if (q.trim()) {
      const t = q.toLowerCase();
      r = r.filter((p) => (p.page_path || '').toLowerCase().includes(t) || (p.page_title || '').toLowerCase().includes(t));
    }
    return r;
  }, [data, filter, q]);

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
                <FileBarChart className="w-5 h-5 text-red-400" />
              </span>
              Page Performance
            </h1>
            <p className="text-gray-400 text-sm mt-1">{data?.count ?? 0} pages tracked over the last {days} days.</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-[#161b22] border border-gray-800 rounded-lg p-1">
              {RANGES.map((r) => (
                <button
                  key={r.days}
                  onClick={() => setDays(r.days)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                    days === r.days ? 'bg-red-600 text-white' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
            <Button onClick={() => refetch()} disabled={isFetching} className="bg-[#161b22] border border-gray-800 hover:bg-[#1a2332] text-white">
              <RefreshCw className={`w-4 h-4 mr-2 ${isFetching ? 'animate-spin' : ''}`} /> Refresh
            </Button>
          </div>
        </div>

        {/* Language Analysis Section */}
        <div className="mb-6">
          <CILanguageAnalysis dateRange={days} selectedPage={null} />
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by path or title…"
              className="w-full bg-[#161b22] border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-[#161b22] border border-gray-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-red-500"
          >
            {PAGE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {/* Table */}
        <div className="bg-[#161b22] border border-gray-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#0d1117]">
                <tr className="text-left text-gray-400 border-b border-gray-800">
                  <th className="py-3 px-4 font-semibold">Page</th>
                  <th className="py-3 px-3 font-semibold">Type</th>
                  <th className="py-3 px-3 font-semibold text-right">Views</th>
                  <th className="py-3 px-3 font-semibold text-right">Visitors</th>
                  <th className="py-3 px-3 font-semibold text-right">Avg Time</th>
                  <th className="py-3 px-3 font-semibold text-right">Bounce %</th>
                  <th className="py-3 px-3 font-semibold text-right">Exit %</th>
                  <th className="py-3 px-3 font-semibold text-right">CTAs</th>
                  <th className="py-3 px-3 font-semibold text-right">Forms</th>
                  <th className="py-3 px-3 font-semibold text-right">Conv %</th>
                </tr>
              </thead>
              <tbody>
                {isLoading && (
                  <tr><td colSpan="10" className="py-8 text-center text-gray-500">Loading…</td></tr>
                )}
                {!isLoading && rows.length === 0 && (
                  <tr><td colSpan="10" className="py-8 text-center text-gray-500">No pages match the current filters.</td></tr>
                )}
                {!isLoading && rows.map((p) => (
                  <tr
                    key={p.page_path}
                    className="border-b border-gray-800/60 hover:bg-white/5 cursor-pointer"
                    onClick={() => setOpenPath(p.page_path)}
                  >
                    <td className="py-2.5 px-4">
                      <div className="text-white font-medium truncate max-w-[280px]">{p.page_title}</div>
                      <div className="text-gray-500 text-xs truncate max-w-[280px]">{p.page_path}</div>
                    </td>
                    <td className="py-2.5 px-3 text-gray-300 text-xs uppercase">{p.page_type}</td>
                    <td className="py-2.5 px-3 text-right text-white tabular-nums">{p.total_views}</td>
                    <td className="py-2.5 px-3 text-right text-white tabular-nums">{p.unique_visitors}</td>
                    <td className="py-2.5 px-3 text-right text-white tabular-nums">{p.average_time_on_page}s</td>
                    <td className="py-2.5 px-3 text-right text-white tabular-nums">{p.bounce_rate}%</td>
                    <td className="py-2.5 px-3 text-right text-white tabular-nums">{p.exit_rate}%</td>
                    <td className="py-2.5 px-3 text-right text-white tabular-nums">{p.cta_clicks}</td>
                    <td className="py-2.5 px-3 text-right text-white tabular-nums">{p.form_submits}/{p.form_starts}</td>
                    <td className="py-2.5 px-3 text-right text-white tabular-nums">{p.conversion_rate}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {openPath && <PageDetailDrawer path={openPath} days={days} onClose={() => setOpenPath(null)} />}
    </div>
  );
}