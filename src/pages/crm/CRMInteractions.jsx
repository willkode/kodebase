import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import CRMLayout from '@/components/crm/CRMLayout';
import StatusBadge from '@/components/crm/StatusBadge';
import EmptyState from '@/components/crm/EmptyState';
import InteractionFormModal from '@/components/crm/InteractionFormModal';
import { MessageSquare, Plus, Trash2, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import moment from 'moment';
import InteractionDetailModal from '@/components/crm/InteractionDetailModal';

export default function CRMInteractions() {
  const [showForm, setShowForm] = useState(false);
  const [selectedInteraction, setSelectedInteraction] = useState(null);
  const qc = useQueryClient();

  const { data: interactions = [], isLoading } = useQuery({
    queryKey: ['crm-interactions-all'],
    queryFn: () => base44.entities.CRMInteraction.list('-created_date', 100)
  });
  const { data: contacts = [] } = useQuery({
    queryKey: ['crm-contacts'],
    queryFn: () => base44.entities.CRMContact.list('-created_date', 200)
  });

  const createMut = useMutation({
    mutationFn: d => base44.entities.CRMInteraction.create(d),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-interactions-all'] })
  });
  const deleteMut = useMutation({
    mutationFn: id => base44.entities.CRMInteraction.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-interactions-all'] })
  });

  return (
    <CRMLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-white text-xl font-bold">Interactions</h2>
          <Button onClick={() => setShowForm(true)} className="bg-red-600 hover:bg-red-700 text-white gap-1"><Plus className="w-4 h-4" /> Log Interaction</Button>
        </div>

        {interactions.length === 0 && !isLoading ? (
          <EmptyState icon={MessageSquare} title="No interactions yet" description="Log your first interaction." actionLabel="Log Interaction" onAction={() => setShowForm(true)} />
        ) : (
          <div className="space-y-3">
            {interactions.map(i => (
              <div key={i.id} className="bg-[#111827] border border-gray-800 rounded-xl p-4 hover:border-gray-700 transition-colors cursor-pointer" onClick={() => setSelectedInteraction(i)}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-white font-medium text-sm">{i.contact_name || 'Unknown'}</span>
                      <StatusBadge value={i.type} />
                      <StatusBadge value={i.sentiment} />
                      {i.is_meaningful && <span className="text-amber-400 text-xs flex items-center gap-0.5"><Star className="w-3 h-3 fill-amber-400" /> Meaningful</span>}
                      {i.followup_required && <span className="text-red-400 text-xs">⚡ Follow-up needed</span>}
                    </div>
                    <p className="text-gray-300 text-sm">{i.summary}</p>
                    {i.outcome && <p className="text-gray-500 text-xs mt-1">Outcome: {i.outcome}</p>}
                    <p className="text-gray-600 text-xs mt-2">{moment(i.created_date).format('MMM D, YYYY h:mm A')}</p>
                  </div>
                  <button onClick={() => { if (confirm('Delete?')) deleteMut.mutate(i.id); }} className="p-1.5 text-gray-500 hover:text-red-400 shrink-0">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <InteractionFormModal open={showForm} onClose={() => setShowForm(false)} onSave={d => createMut.mutateAsync(d)} contacts={contacts} />

      <InteractionDetailModal
        open={!!selectedInteraction}
        onClose={() => setSelectedInteraction(null)}
        interaction={selectedInteraction}
        onDelete={() => { deleteMut.mutate(selectedInteraction.id); setSelectedInteraction(null); }}
      />
    </CRMLayout>
  );
}