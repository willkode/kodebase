import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { X, Eye, MousePointerClick, ClipboardList, Clock, ChevronRight } from 'lucide-react';

export default function PageDetailDrawer({ path, days, onClose }) {
  const { data, isLoading } = useQuery({
    queryKey: ['page-detail', path, days],
    queryFn: async () => {
      const res = await base44.functions.invoke('getPageDetail', { path, days });
      return res.data;
    },
    enabled: !!path,
  });

  if (!path) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-black/60" onClick={onClose} />
      <aside className="w-full max-w-xl bg-[#0a0e17] border-l border-gray-800 overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-gray-800">
          <div className="min-w-0">
            <p className="text-xs text-gray-400 uppercase tracking-wider">Page Detail</p>
            <h2 className="text-white font-semibold truncate">{data?.page_title || path}</h2>
            <p className="text-gray-500 text-xs truncate">{path}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white p-2" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {isLoading && (
            <div className="grid grid-cols-2 gap-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-20 rounded-xl bg-[#161b22] border border-gray-800 animate-pulse" />
              ))}
            </div>
          )}

          {!isLoading && data && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <Stat icon={Eye} label="Views" value={data.page_views} />
                <Stat icon={Eye} label="Unique Visitors" value={data.unique_visitors} />
                <Stat icon={MousePointerClick} label="CTA Clicks" value={data.cta_clicks} />
                <Stat icon={ClipboardList} label="Form Submits" value={data.form_submits} />
                <Stat icon={Clock} label="Avg Time" value={`${data.average_time_on_page}s`} />
                <Stat icon={ClipboardList} label="Form Starts" value={data.form_starts} />
              </div>

              <Block title="Scroll Depth">
                <div className="grid grid-cols-4 gap-2">
                  {[25, 50, 75, 100].map((p) => (
                    <div key={p} className="bg-[#161b22] border border-gray-800 rounded-lg p-3 text-center">
                      <div className="text-gray-400 text-xs">{p}%</div>
                      <div className="text-white font-semibold tabular-nums mt-1">{data.scroll[p] ?? 0}</div>
                    </div>
                  ))}
                </div>
              </Block>

              <Block title="Top CTAs on This Page">
                {data.top_ctas?.length ? (
                  <ul className="space-y-1">
                    {data.top_ctas.map((c) => (
                      <li key={c.label} className="flex items-center justify-between text-sm">
                        <span className="text-gray-300 truncate max-w-[70%]">{c.label}</span>
                        <span className="text-white tabular-nums">{c.count}</span>
                      </li>
                    ))}
                  </ul>
                ) : <p className="text-gray-500 text-sm">No CTA clicks recorded.</p>}
              </Block>

              <Block title="Top Referrers">
                {data.top_referrers?.length ? (
                  <ul className="space-y-1">
                    {data.top_referrers.map((r) => (
                      <li key={r.host} className="flex items-center justify-between text-sm">
                        <span className="text-gray-300 truncate max-w-[70%]">{r.host}</span>
                        <span className="text-white tabular-nums">{r.count}</span>
                      </li>
                    ))}
                  </ul>
                ) : <p className="text-gray-500 text-sm">No referrer data.</p>}
              </Block>

              <Block title="Event Breakdown">
                <ul className="space-y-1">
                  {Object.entries(data.event_counts || {}).map(([k, v]) => (
                    <li key={k} className="flex items-center justify-between text-sm">
                      <span className="text-gray-300 capitalize">{k.replaceAll('_', ' ')}</span>
                      <span className="text-white tabular-nums">{v}</span>
                    </li>
                  ))}
                </ul>
              </Block>

              <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4 text-sm text-gray-300 flex items-start gap-2">
                <ChevronRight className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                AI improvement recommendations for this page will appear here in Phase 3.
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="bg-[#161b22] border border-gray-800 rounded-xl p-3">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-3.5 h-3.5 text-red-400" />
        <span className="text-xs text-gray-400 uppercase tracking-wider">{label}</span>
      </div>
      <div className="text-lg font-bold text-white tabular-nums">{value}</div>
    </div>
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