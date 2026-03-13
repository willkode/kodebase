import React from 'react';
import StatusBadge from '@/components/crm/StatusBadge';
import { MessageSquare, Target, ShoppingCart, Star, ArrowRight } from 'lucide-react';
import moment from 'moment';

function buildTimeline(interactions, leads, orders) {
  const items = [];

  interactions.forEach(i => items.push({
    id: i.id,
    type: 'interaction',
    subtype: i.type,
    title: i.summary,
    outcome: i.outcome,
    sentiment: i.sentiment,
    is_meaningful: i.is_meaningful,
    followup_required: i.followup_required,
    date: i.created_date,
  }));

  leads.forEach(l => items.push({
    id: l.id,
    type: 'lead',
    title: `Lead: ${l.service_of_interest}`,
    stage: l.stage,
    value: l.estimated_value,
    temperature: l.temperature,
    date: l.created_date,
  }));

  orders.forEach(o => items.push({
    id: o.id,
    type: 'order',
    title: `Order: ${o.service}`,
    status: o.status,
    value: o.value,
    date: o.created_date,
  }));

  return items.sort((a, b) => new Date(b.date) - new Date(a.date));
}

const iconMap = {
  interaction: MessageSquare,
  lead: Target,
  order: ShoppingCart,
};

const colorMap = {
  interaction: 'border-purple-500/40 bg-purple-500/10',
  lead: 'border-amber-500/40 bg-amber-500/10',
  order: 'border-green-500/40 bg-green-500/10',
};

const dotColorMap = {
  interaction: 'bg-purple-400',
  lead: 'bg-amber-400',
  order: 'bg-green-400',
};

export default function UnifiedTimeline({ interactions, leads, orders }) {
  const timeline = buildTimeline(interactions, leads, orders);

  if (timeline.length === 0) {
    return <p className="text-gray-600 text-sm py-4">No activity yet.</p>;
  }

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-[11px] top-3 bottom-3 w-px bg-gray-800" />

      <div className="space-y-3">
        {timeline.map(item => {
          const Icon = iconMap[item.type];
          return (
            <div key={`${item.type}-${item.id}`} className="flex gap-3 relative">
              {/* Dot */}
              <div className={`w-[22px] h-[22px] rounded-full flex items-center justify-center shrink-0 z-10 border ${colorMap[item.type]}`}>
                <div className={`w-2 h-2 rounded-full ${dotColorMap[item.type]}`} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 pb-1">
                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                  <span className="text-gray-500 text-xs">{moment(item.date).format('MMM D, h:mm A')}</span>
                  {item.type === 'interaction' && <StatusBadge value={item.subtype} />}
                  {item.type === 'interaction' && <StatusBadge value={item.sentiment} />}
                  {item.type === 'lead' && <StatusBadge value={item.stage} />}
                  {item.type === 'lead' && <StatusBadge value={item.temperature} />}
                  {item.type === 'order' && <StatusBadge value={item.status} />}
                  {item.is_meaningful && <span className="text-amber-400 text-xs">★</span>}
                  {item.followup_required && <span className="text-red-400 text-xs font-medium">Follow-up</span>}
                </div>
                <p className="text-gray-300 text-sm">{item.title}</p>
                {item.outcome && <p className="text-gray-500 text-xs mt-0.5">→ {item.outcome}</p>}
                {item.value && <span className="text-green-400 text-xs font-medium">${item.value.toLocaleString()}</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}