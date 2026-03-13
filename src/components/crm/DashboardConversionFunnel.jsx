import React from 'react';

const FUNNEL_STAGES = [
  { key: 'new', label: 'New Leads', color: 'bg-blue-500' },
  { key: 'contacted', label: 'Contacted', color: 'bg-cyan-500' },
  { key: 'qualified', label: 'Qualified', color: 'bg-amber-500' },
  { key: 'proposal_sent', label: 'Proposal Sent', color: 'bg-purple-500' },
  { key: 'negotiation', label: 'Negotiation', color: 'bg-orange-500' },
  { key: 'won', label: 'Won', color: 'bg-green-500' },
];

export default function DashboardConversionFunnel({ leads }) {
  const totalLeads = leads.length;
  if (totalLeads === 0) {
    return (
      <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
        <h3 className="text-white font-semibold mb-4">Conversion Funnel</h3>
        <p className="text-gray-600 text-sm py-8 text-center">No leads to analyze.</p>
      </div>
    );
  }

  // Count leads that reached each stage (cumulative — if a lead is at "won", it passed through all prior stages)
  const stageOrder = FUNNEL_STAGES.map(s => s.key);
  const stageCounts = FUNNEL_STAGES.map(stage => {
    const stageIdx = stageOrder.indexOf(stage.key);
    const count = leads.filter(l => {
      const leadIdx = stageOrder.indexOf(l.stage);
      return leadIdx >= stageIdx;
    }).length;
    return { ...stage, count };
  });

  const maxCount = stageCounts[0]?.count || 1;
  const wonCount = leads.filter(l => l.stage === 'won').length;
  const conversionRate = totalLeads > 0 ? ((wonCount / totalLeads) * 100).toFixed(0) : 0;

  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold">Conversion Funnel</h3>
        <div className="text-right">
          <span className="text-green-400 text-sm font-bold">{conversionRate}%</span>
          <span className="text-gray-500 text-xs ml-1">win rate</span>
        </div>
      </div>
      <div className="space-y-2">
        {stageCounts.map((stage, i) => {
          const width = maxCount > 0 ? Math.max((stage.count / maxCount) * 100, 8) : 8;
          return (
            <div key={stage.key} className="flex items-center gap-3">
              <span className="text-gray-500 text-xs w-24 text-right shrink-0">{stage.label}</span>
              <div className="flex-1 h-7 bg-gray-800/50 rounded-md overflow-hidden relative">
                <div
                  className={`h-full ${stage.color} rounded-md transition-all flex items-center justify-end pr-2`}
                  style={{ width: `${width}%`, opacity: 0.7 + (i * 0.05) }}
                >
                  <span className="text-white text-xs font-bold">{stage.count}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}