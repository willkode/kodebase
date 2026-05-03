import React, { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function CILanguageAnalysis({ dateRange, selectedPage }) {
  const { data: pagePerformance = [] } = useQuery({
    queryKey: ['pagePerformance', selectedPage, dateRange],
    queryFn: async () => {
      const query = selectedPage ? { page_path: selectedPage } : {};
      return await base44.entities.PagePerformance.filter(query);
    },
  });

  const languageStats = useMemo(() => {
    const stats = {};
    pagePerformance.forEach((page) => {
      const lang = page.language || 'en';
      if (!stats[lang]) {
        stats[lang] = {
          views: 0,
          conversions: 0,
          conversionRate: 0,
          revenue: 0,
          visitors: 0,
        };
      }
      stats[lang].views += page.total_views || 0;
      stats[lang].conversions += page.conversion_count || 0;
      stats[lang].revenue += page.revenue_attributed || 0;
      stats[lang].visitors += page.unique_visitors || 0;
    });

    Object.keys(stats).forEach((lang) => {
      const views = stats[lang].views || 1;
      stats[lang].conversionRate = ((stats[lang].conversions / views) * 100).toFixed(2);
    });

    return Object.entries(stats).sort((a, b) => b[1].views - a[1].views);
  }, [pagePerformance]);

  const getTrendColor = (current, previous) => {
    if (!previous) return 'text-gray-400';
    if (current > previous) return 'text-green-500';
    if (current < previous) return 'text-red-500';
    return 'text-gray-400';
  };

  const getTrendIcon = (current, previous) => {
    if (!previous) return <Minus className="w-4 h-4" />;
    if (current > previous) return <TrendingUp className="w-4 h-4" />;
    if (current < previous) return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  return (
    <div className="bg-[#161b22] rounded-lg border border-gray-800 p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Performance by Language</h3>
      
      {languageStats.length === 0 ? (
        <p className="text-gray-400 text-sm">No language data available</p>
      ) : (
        <div className="space-y-4">
          {languageStats.map(([lang, stats]) => (
            <div
              key={lang}
              className="bg-[#0d1117] border border-gray-700 rounded-lg p-4 hover:border-gray-600 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="inline-block px-3 py-1 bg-red-500/10 border border-red-500/30 rounded-full text-sm font-semibold text-red-300">
                    {lang.toUpperCase()}
                  </span>
                  <span className="text-gray-400 text-sm">{stats.visitors.toLocaleString()} visitors</span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                <div>
                  <p className="text-gray-500 text-xs mb-1">Views</p>
                  <p className="text-white font-semibold text-lg">{stats.views.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs mb-1">Conversions</p>
                  <p className="text-white font-semibold text-lg">{stats.conversions.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs mb-1">Conv. Rate</p>
                  <p className="text-white font-semibold text-lg">{stats.conversionRate}%</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs mb-1">Revenue</p>
                  <p className="text-white font-semibold text-lg">${(stats.revenue || 0).toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}