import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const STAGE_CONFIG = {
  new: { label: 'New', color: '#3B82F6' },
  contacted: { label: 'Contacted', color: '#06B6D4' },
  qualified: { label: 'Qualified', color: '#F59E0B' },
  proposal_sent: { label: 'Proposal', color: '#A855F7' },
  negotiation: { label: 'Negotiation', color: '#F97316' },
  won: { label: 'Won', color: '#22C55E' },
  lost: { label: 'Lost', color: '#EF4444' },
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-[#1a2332] border border-gray-700 rounded-lg px-3 py-2 text-sm">
      <p className="text-white font-medium">{d.label}</p>
      <p className="text-gray-400">{d.count} lead{d.count !== 1 ? 's' : ''}</p>
      <p className="text-green-400 font-medium">${d.value.toLocaleString()}</p>
    </div>
  );
};

export default function DashboardPipelineChart({ leads }) {
  const data = Object.entries(STAGE_CONFIG)
    .filter(([key]) => key !== 'lost')
    .map(([key, cfg]) => {
      const stageLeads = leads.filter(l => l.stage === key);
      return {
        stage: key,
        label: cfg.label,
        color: cfg.color,
        count: stageLeads.length,
        value: stageLeads.reduce((s, l) => s + (l.estimated_value || 0), 0),
      };
    });

  const totalPipeline = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold">Pipeline by Stage</h3>
        <span className="text-green-400 text-sm font-bold">${totalPipeline.toLocaleString()}</span>
      </div>
      {totalPipeline === 0 ? (
        <p className="text-gray-600 text-sm py-8 text-center">No pipeline data yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
            <XAxis dataKey="label" tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} fillOpacity={0.8} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}