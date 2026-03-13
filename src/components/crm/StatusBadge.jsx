import React from 'react';

const colorMap = {
  // Temperatures
  hot: 'bg-red-500/20 text-red-400 border-red-500/30',
  warm: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  active: 'bg-green-500/20 text-green-400 border-green-500/30',
  cool: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  cold: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  stalled: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  drifting: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  at_risk: 'bg-red-500/20 text-red-400 border-red-500/30',
  champion: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  // Stages
  new: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  contacted: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  qualified: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  proposal_sent: 'bg-violet-500/20 text-violet-400 border-violet-500/30',
  negotiation: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  won: 'bg-green-500/20 text-green-400 border-green-500/30',
  lost: 'bg-red-500/20 text-red-400 border-red-500/30',
  // Statuses
  prospect: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  client: 'bg-green-500/20 text-green-400 border-green-500/30',
  active_client: 'bg-green-500/20 text-green-400 border-green-500/30',
  past_client: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  inactive: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  partner: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  // Orders
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  in_progress: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  delivered: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  completed: 'bg-green-500/20 text-green-400 border-green-500/30',
  cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
  on_hold: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  // Urgency
  low: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  critical: 'bg-red-500/20 text-red-400 border-red-500/30',
  // Health
  excellent: 'bg-green-500/20 text-green-400 border-green-500/30',
  good: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  fair: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  poor: 'bg-red-500/20 text-red-400 border-red-500/30',
  // Sentiment
  positive: 'bg-green-500/20 text-green-400 border-green-500/30',
  neutral: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  negative: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export default function StatusBadge({ value, className = '' }) {
  if (!value) return null;
  const colors = colorMap[value] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  const label = value.replace(/_/g, ' ');
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border capitalize ${colors} ${className}`}>
      {label}
    </span>
  );
}