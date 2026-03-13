import React from 'react';
import { TrendingUp, TrendingDown, Activity, Clock, Star, AlertTriangle } from 'lucide-react';
import moment from 'moment';

function getRelationshipScore(contact, interactions, leads, orders) {
  let score = 50; // baseline

  // Recency bonus/penalty
  const lastTouch = contact.last_contact_date || contact.last_meaningful_interaction;
  if (lastTouch) {
    const daysSince = moment().diff(moment(lastTouch), 'days');
    if (daysSince <= 3) score += 20;
    else if (daysSince <= 7) score += 10;
    else if (daysSince <= 14) score += 5;
    else if (daysSince > 30) score -= 10;
    else if (daysSince > 60) score -= 25;
  } else {
    score -= 15;
  }

  // Interaction volume
  const meaningful = interactions.filter(i => i.is_meaningful).length;
  score += Math.min(meaningful * 5, 20);

  // Positive sentiment
  const positive = interactions.filter(i => i.sentiment === 'positive').length;
  const negative = interactions.filter(i => i.sentiment === 'negative').length;
  score += positive * 3;
  score -= negative * 5;

  // Active leads/orders
  const activeLeads = leads.filter(l => !['won', 'lost'].includes(l.stage)).length;
  const activeOrders = orders.filter(o => ['pending', 'in_progress'].includes(o.status)).length;
  score += activeLeads * 5;
  score += activeOrders * 10;

  // Won deals
  const wonLeads = leads.filter(l => l.stage === 'won').length;
  score += wonLeads * 8;

  return Math.max(0, Math.min(100, Math.round(score)));
}

function getScoreLabel(score) {
  if (score >= 80) return { label: 'Excellent', color: 'text-green-400', bg: 'bg-green-500' };
  if (score >= 60) return { label: 'Good', color: 'text-blue-400', bg: 'bg-blue-500' };
  if (score >= 40) return { label: 'Fair', color: 'text-amber-400', bg: 'bg-amber-500' };
  if (score >= 20) return { label: 'At Risk', color: 'text-orange-400', bg: 'bg-orange-500' };
  return { label: 'Cold', color: 'text-red-400', bg: 'bg-red-500' };
}

export default function RelationshipScoreCard({ contact, interactions, leads, orders }) {
  const score = getRelationshipScore(contact, interactions, leads, orders);
  const { label, color, bg } = getScoreLabel(score);

  const lastTouch = contact.last_contact_date || contact.last_meaningful_interaction;
  const daysSince = lastTouch ? moment().diff(moment(lastTouch), 'days') : null;
  const meaningfulCount = interactions.filter(i => i.is_meaningful).length;
  const totalValue = [...leads, ...orders].reduce((sum, item) => sum + (item.estimated_value || item.value || 0), 0);
  const pendingFollowups = interactions.filter(i => i.followup_required).length;

  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
      <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Relationship Intelligence</h3>

      {/* Score bar */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className={`text-sm font-bold ${color}`}>{label}</span>
            <span className="text-gray-500 text-xs">{score}/100</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div className={`${bg} h-2 rounded-full transition-all`} style={{ width: `${score}%` }} />
          </div>
        </div>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center gap-2 text-sm">
          <Clock className="w-3.5 h-3.5 text-gray-500" />
          <span className="text-gray-400">Last touch:</span>
          <span className={`font-medium ${daysSince !== null && daysSince > 14 ? 'text-amber-400' : 'text-gray-300'}`}>
            {daysSince !== null ? `${daysSince}d ago` : 'Never'}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Star className="w-3.5 h-3.5 text-gray-500" />
          <span className="text-gray-400">Meaningful:</span>
          <span className="text-gray-300 font-medium">{meaningfulCount}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <TrendingUp className="w-3.5 h-3.5 text-gray-500" />
          <span className="text-gray-400">Value:</span>
          <span className="text-green-400 font-medium">${totalValue.toLocaleString()}</span>
        </div>
        {pendingFollowups > 0 && (
          <div className="flex items-center gap-2 text-sm">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-amber-400 font-medium">{pendingFollowups} follow-up{pendingFollowups > 1 ? 's' : ''} pending</span>
          </div>
        )}
      </div>
    </div>
  );
}