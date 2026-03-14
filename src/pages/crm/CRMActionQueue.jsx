import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import CRMLayout from '@/components/crm/CRMLayout';
import StatusBadge from '@/components/crm/StatusBadge';
import { Zap, Check, Clock, AlertTriangle, Target, MessageSquare, Calendar, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import moment from 'moment';
import ActionDetailModal from '@/components/crm/ActionDetailModal';

export default function CRMActionQueue() {
  const qc = useQueryClient();
  const [filter, setFilter] = useState('all'); // all, interactions, leads
  const [selectedAction, setSelectedAction] = useState(null);

  const { data: interactions = [] } = useQuery({
    queryKey: ['crm-interactions-followup'],
    queryFn: () => base44.entities.CRMInteraction.filter({ followup_required: true }, '-created_date', 50)
  });

  const { data: leads = [] } = useQuery({
    queryKey: ['crm-leads-actions'],
    queryFn: () => base44.entities.CRMLead.list('-created_date', 100)
  });

  const updateInteraction = useMutation({
    mutationFn: ({ id, data }) => base44.entities.CRMInteraction.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-interactions-followup'] })
  });

  const updateLead = useMutation({
    mutationFn: ({ id, data }) => base44.entities.CRMLead.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-leads-actions'] })
  });

  const markFollowupDone = (id) => {
    updateInteraction.mutate({ id, data: { followup_required: false } });
  };

  // Build action items
  const actionItems = [];

  // Follow-up interactions
  interactions.forEach(i => {
    actionItems.push({
      id: `int-${i.id}`,
      entityId: i.id,
      type: 'followup',
      contact_name: i.contact_name || 'Unknown',
      contact_id: i.contact_id,
      title: i.summary,
      subtitle: i.outcome || '',
      urgency: 'medium',
      date: i.created_date,
      icon: MessageSquare,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10 border-purple-500/20',
      onDismiss: () => markFollowupDone(i.id),
    });
  });

  // Leads with next_action or overdue follow-up
  const activeLeads = leads.filter(l => !['won', 'lost'].includes(l.stage));
  activeLeads.forEach(l => {
    const isOverdue = l.next_followup_date && moment(l.next_followup_date).isBefore(moment(), 'day');
    const isDueToday = l.next_followup_date && moment(l.next_followup_date).isSame(moment(), 'day');
    const isDueSoon = l.next_followup_date && moment(l.next_followup_date).isBetween(moment(), moment().add(3, 'days'), 'day');

    if (isOverdue || isDueToday || isDueSoon || (l.next_action && l.stage === 'new')) {
      actionItems.push({
        id: `lead-${l.id}`,
        entityId: l.id,
        type: 'lead_action',
        contact_name: l.contact_name || 'Unknown',
        contact_id: l.contact_id,
        title: l.next_action || `Follow up on ${l.service_of_interest}`,
        subtitle: l.service_of_interest,
        urgency: isOverdue ? 'high' : isDueToday ? 'medium' : 'low',
        date: l.next_followup_date || l.created_date,
        isOverdue,
        isDueToday,
        stage: l.stage,
        value: l.estimated_value,
        icon: Target,
        color: 'text-amber-400',
        bgColor: isOverdue ? 'bg-red-500/10 border-red-500/20' : 'bg-amber-500/10 border-amber-500/20',
      });
    }
  });

  // Sort by urgency then date
  const urgencyOrder = { high: 0, critical: 0, medium: 1, low: 2 };
  actionItems.sort((a, b) => (urgencyOrder[a.urgency] || 1) - (urgencyOrder[b.urgency] || 1));

  const filteredItems = filter === 'all' ? actionItems
    : filter === 'interactions' ? actionItems.filter(i => i.type === 'followup')
    : actionItems.filter(i => i.type === 'lead_action');

  return (
    <CRMLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-white text-xl font-bold">Action Queue</h2>
            <span className="text-gray-500 text-sm bg-gray-800 px-2.5 py-0.5 rounded-full">{actionItems.length} items</span>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2">
          {[
            { key: 'all', label: 'All' },
            { key: 'interactions', label: 'Follow-ups' },
            { key: 'leads', label: 'Lead Actions' },
          ].map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filter === f.key
                  ? 'bg-red-600/20 text-red-400 border border-red-600/30'
                  : 'bg-gray-800/50 text-gray-400 border border-gray-800 hover:border-gray-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {filteredItems.length === 0 ? (
          <div className="bg-[#111827] border border-gray-800 rounded-xl p-12 text-center">
            <Check className="w-10 h-10 text-green-500 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">All caught up! No pending actions.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredItems.map(item => {
              const Icon = item.icon;
              return (
                <div key={item.id} className={`flex items-start gap-3 p-4 border rounded-xl transition-colors cursor-pointer hover:border-current ${item.bgColor}`} onClick={() => setSelectedAction(item)}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-gray-800/50`}>
                    <Icon className={`w-4 h-4 ${item.color}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <Link to={`/crm/contacts/${item.contact_id}`} className="text-white text-sm font-semibold hover:text-red-400 transition-colors">
                        {item.contact_name}
                      </Link>
                      {item.isOverdue && <span className="text-xs text-red-400 font-medium bg-red-500/10 px-1.5 py-0.5 rounded">Overdue</span>}
                      {item.isDueToday && <span className="text-xs text-amber-400 font-medium bg-amber-500/10 px-1.5 py-0.5 rounded">Due Today</span>}
                      {item.stage && <StatusBadge value={item.stage} />}
                    </div>
                    <p className="text-gray-300 text-sm line-clamp-2">{item.title}</p>
                    {item.subtitle && <p className="text-gray-500 text-xs mt-0.5">{item.subtitle}</p>}
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className="text-gray-600 text-xs">{moment(item.date).fromNow()}</span>
                      {item.value && <span className="text-green-400 text-xs font-medium">${item.value.toLocaleString()}</span>}
                    </div>
                  </div>

                  {item.onDismiss && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={item.onDismiss}
                      className="text-gray-500 hover:text-green-400 shrink-0 h-8"
                    >
                      <Check className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <ActionDetailModal
        open={!!selectedAction}
        onClose={() => setSelectedAction(null)}
        action={selectedAction}
        onDismiss={selectedAction?.onDismiss}
      />
    </CRMLayout>
  );
}