import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import {
  BarChart3, Users, Eye, MousePointerClick, ClipboardList, TrendingUp,
  ArrowLeft, Globe, Target, Sparkles, RefreshCw, FileBarChart, GitBranch, Settings as SettingsIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import CIStatCard from '@/components/conversion/CIStatCard';
import NoIndex from '@/components/seo/NoIndex';
import CIInsightsLauncher from '@/components/agents/launchers/CIInsightsLauncher';

const RANGES = [
  { label: '7d', days: 7 },
  { label: '30d', days: 30 },
  { label: '90d', days: 90 },
];

export default function ConversionIntelligence() {
  const { user, isLoadingAuth } = useAuth();
  const [days, setDays] = useState(30);

  const { data, isLoading, refetch, isFetching } = useQuery({
    queryKey: ['conversion-overview', days],
    queryFn: async () => {
      const res = await base44.functions.invoke('getConversionOverview', { days });
      // Functions return Axios-shaped response; payload in res.data
      return res.data;
    },
    enabled: user?.role === 'admin',
    staleTime: 60_000,
  });

  if (isLoadingAuth) {
    return (
      <div className="bg-[#0a0e17] min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-800 border-t-red-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="bg-[#0a0e17] min-h-screen py-16">
        <div className="container mx-auto px-6">
          <div className="bg-[#161b22] border border-gray-800 rounded-xl p-8 text-center">
            <h1 className="text-xl font-bold text-white mb-2">Admin access required</h1>
            <p className="text-gray-400 text-sm">This area is restricted to administrators.</p>
          </div>
        </div>
      </div>
    );
  }

  const overall = data?.overall;
  const conversions = data?.conversions || {};
  const topPages = data?.top_pages || [];
  const trafficSources = data?.traffic_sources || {};
  const topCtas = data?.top_ctas || [];

  return (
    <div className="bg-[#0a0e17] min-h-screen py-12">
      <NoIndex />
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <Link to="/Admin" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white mb-3">
              <ArrowLeft className="w-4 h-4" /> Back to Admin
            </Link>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <span className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-red-400" />
              </span>
              Conversion Intelligence
            </h1>
            <p className="text-gray-400 text-sm mt-1">User behavior, page performance, and conversion signals across the site.</p>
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
            <Button
              onClick={() => refetch()}
              disabled={isFetching}
              className="bg-[#161b22] border border-gray-800 hover:bg-[#1a2332] text-white"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isFetching ? 'animate-spin' : ''}`} /> Refresh
            </Button>
          </div>
        </div>

        {/* Subnav */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
          <Link to="/admin/conversion-intelligence/pages" className="bg-[#161b22] border border-gray-800 rounded-xl p-4 hover:border-red-500/50 transition-colors flex items-center gap-3">
            <span className="w-9 h-9 bg-red-500/20 rounded-lg flex items-center justify-center"><FileBarChart className="w-4 h-4 text-red-400" /></span>
            <div><div className="text-white font-semibold text-sm">Page Performance</div><div className="text-gray-500 text-xs">Per-page metrics & detail</div></div>
          </Link>
          <Link to="/admin/conversion-intelligence/funnels" className="bg-[#161b22] border border-gray-800 rounded-xl p-4 hover:border-red-500/50 transition-colors flex items-center gap-3">
            <span className="w-9 h-9 bg-red-500/20 rounded-lg flex items-center justify-center"><GitBranch className="w-4 h-4 text-red-400" /></span>
            <div><div className="text-white font-semibold text-sm">Funnels</div><div className="text-gray-500 text-xs">Build & analyze user flows</div></div>
          </Link>
          <Link to="/admin/conversion-intelligence/goals" className="bg-[#161b22] border border-gray-800 rounded-xl p-4 hover:border-red-500/50 transition-colors flex items-center gap-3">
            <span className="w-9 h-9 bg-red-500/20 rounded-lg flex items-center justify-center"><Target className="w-4 h-4 text-red-400" /></span>
            <div><div className="text-white font-semibold text-sm">Conversion Goals</div><div className="text-gray-500 text-xs">Define what counts as a win</div></div>
          </Link>
          <Link to="/admin/conversion-intelligence/recommendations" className="bg-[#161b22] border border-gray-800 rounded-xl p-4 hover:border-red-500/50 transition-colors flex items-center gap-3">
            <span className="w-9 h-9 bg-red-500/20 rounded-lg flex items-center justify-center"><Sparkles className="w-4 h-4 text-red-400" /></span>
            <div><div className="text-white font-semibold text-sm">AI Recommendations</div><div className="text-gray-500 text-xs">Auto growth insights</div></div>
          </Link>
          <Link to="/admin/conversion-intelligence/settings" className="bg-[#161b22] border border-gray-800 rounded-xl p-4 hover:border-red-500/50 transition-colors flex items-center gap-3">
            <span className="w-9 h-9 bg-red-500/20 rounded-lg flex items-center justify-center"><SettingsIcon className="w-4 h-4 text-red-400" /></span>
            <div><div className="text-white font-semibold text-sm">Settings</div><div className="text-gray-500 text-xs">Pages, CTAs & alerts</div></div>
          </Link>
        </div>

        <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4 mb-6 flex items-start gap-3">
          <Sparkles className="w-4 h-4 text-red-400 mt-0.5" />
          <div className="text-sm text-gray-300">
            <span className="text-white font-semibold">Phase 3 active.</span>{' '}
            Conversion Intelligence now includes AI recommendations, scheduled weekly analysis, and urgent-priority email alerts.
          </div>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-[#161b22] border border-gray-800 rounded-xl p-4 h-28 animate-pulse" />
            ))}
          </div>
        )}

        {!isLoading && data && (
          <>
            {/* Top KPIs */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <CIStatCard icon={Users} label="Visitors" value={(overall?.visitors ?? 0).toLocaleString()} />
              <CIStatCard icon={Globe} label="Sessions" value={(overall?.sessions ?? 0).toLocaleString()} />
              <CIStatCard icon={Eye} label="Page Views" value={(overall?.page_views ?? 0).toLocaleString()} />
              <CIStatCard icon={Target} label="Conversions" value={(overall?.total_conversions ?? 0).toLocaleString()} sub={`${overall?.conversion_rate ?? 0}% of sessions`} />
              <CIStatCard icon={MousePointerClick} label="CTA Clicks" value={(overall?.cta_clicks ?? 0).toLocaleString()} />
              <CIStatCard icon={ClipboardList} label="Form Starts" value={(overall?.form_starts ?? 0).toLocaleString()} />
              <CIStatCard icon={ClipboardList} label="Form Submits" value={(overall?.form_submits ?? 0).toLocaleString()} />
              <CIStatCard icon={TrendingUp} label="Window" value={`${data.days}d`} sub="Selected range" />
            </div>

            {/* Conversion breakdown + Traffic sources */}
            <div className="grid lg:grid-cols-2 gap-4 mb-8">
              <div className="bg-[#161b22] border border-gray-800 rounded-xl p-5">
                <h2 className="text-white font-semibold mb-4">Conversion Sources</h2>
                <div className="space-y-2">
                  {Object.entries(conversions).map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between text-sm">
                      <span className="text-gray-300 capitalize">{k.replaceAll('_', ' ')}</span>
                      <span className="text-white font-semibold tabular-nums">{v}</span>
                    </div>
                  ))}
                  {Object.keys(conversions).length === 0 && (
                    <p className="text-gray-500 text-sm">No conversions in this window.</p>
                  )}
                </div>
              </div>

              <div className="bg-[#161b22] border border-gray-800 rounded-xl p-5">
                <h2 className="text-white font-semibold mb-4">Traffic Sources</h2>
                <div className="space-y-2">
                  {Object.entries(trafficSources).map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between text-sm">
                      <span className="text-gray-300 capitalize">{k}</span>
                      <span className="text-white font-semibold tabular-nums">{v}</span>
                    </div>
                  ))}
                  {Object.keys(trafficSources).length === 0 && (
                    <p className="text-gray-500 text-sm">No session data yet.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Top pages */}
            <div className="bg-[#161b22] border border-gray-800 rounded-xl p-5 mb-8">
              <h2 className="text-white font-semibold mb-4">Top Pages</h2>
              {topPages.length === 0 ? (
                <p className="text-gray-500 text-sm">No page views yet in this window.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-gray-400 border-b border-gray-800">
                        <th className="py-2 pr-4 font-semibold">Page</th>
                        <th className="py-2 pr-4 font-semibold text-right">Views</th>
                        <th className="py-2 pr-4 font-semibold text-right">Visitors</th>
                        <th className="py-2 pr-4 font-semibold text-right">CTA Clicks</th>
                        <th className="py-2 pr-4 font-semibold text-right">Form Submits</th>
                      </tr>
                    </thead>
                    <tbody>
                      {topPages.map((p) => (
                        <tr key={p.path} className="border-b border-gray-800/60 hover:bg-white/5">
                          <td className="py-2 pr-4">
                            <div className="text-white font-medium truncate max-w-[360px]">{p.title || p.path}</div>
                            <div className="text-gray-500 text-xs truncate max-w-[360px]">{p.path}</div>
                          </td>
                          <td className="py-2 pr-4 text-right text-white tabular-nums">{p.views}</td>
                          <td className="py-2 pr-4 text-right text-white tabular-nums">{p.unique_visitors}</td>
                          <td className="py-2 pr-4 text-right text-white tabular-nums">{p.cta_clicks}</td>
                          <td className="py-2 pr-4 text-right text-white tabular-nums">{p.form_submits}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Top CTAs */}
            <div className="bg-[#161b22] border border-gray-800 rounded-xl p-5">
              <h2 className="text-white font-semibold mb-4">Top CTAs</h2>
              {topCtas.length === 0 ? (
                <p className="text-gray-500 text-sm">No CTA clicks yet.</p>
              ) : (
                <div className="space-y-2">
                  {topCtas.map((c) => (
                    <div key={c.label} className="flex items-center justify-between text-sm">
                      <span className="text-gray-300 truncate max-w-[70%]">{c.label}</span>
                      <span className="text-white font-semibold tabular-nums">{c.count}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
      <CIInsightsLauncher />
    </div>
  );
}