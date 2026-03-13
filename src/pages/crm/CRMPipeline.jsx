import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import CRMLayout from '@/components/crm/CRMLayout';
import StatusBadge from '@/components/crm/StatusBadge';
import LeadFormModal from '@/components/crm/LeadFormModal';
import { Target, Plus, DollarSign, User, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import moment from 'moment';

const STAGES = [
  { key: 'new', label: 'New', color: 'border-t-blue-500' },
  { key: 'contacted', label: 'Contacted', color: 'border-t-cyan-500' },
  { key: 'qualified', label: 'Qualified', color: 'border-t-amber-500' },
  { key: 'proposal_sent', label: 'Proposal', color: 'border-t-purple-500' },
  { key: 'negotiation', label: 'Negotiation', color: 'border-t-orange-500' },
  { key: 'won', label: 'Won', color: 'border-t-green-500' },
  { key: 'lost', label: 'Lost', color: 'border-t-red-500' },
];

export default function CRMPipeline() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const qc = useQueryClient();

  const { data: leads = [] } = useQuery({
    queryKey: ['crm-leads'],
    queryFn: () => base44.entities.CRMLead.list('-created_date', 200)
  });
  const { data: contacts = [] } = useQuery({
    queryKey: ['crm-contacts'],
    queryFn: () => base44.entities.CRMContact.list('-created_date', 200)
  });

  const updateMut = useMutation({
    mutationFn: ({ id, data }) => base44.entities.CRMLead.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-leads'] })
  });
  const createMut = useMutation({
    mutationFn: d => base44.entities.CRMLead.create(d),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-leads'] })
  });

  const handleSave = async (data) => {
    if (editing) await updateMut.mutateAsync({ id: editing.id, data });
    else await createMut.mutateAsync(data);
  };

  const moveStage = (lead, newStage) => {
    updateMut.mutate({ id: lead.id, data: { stage: newStage } });
  };

  return (
    <CRMLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-white text-xl font-bold">Pipeline</h2>
          <Button onClick={() => { setEditing(null); setShowForm(true); }} className="bg-red-600 hover:bg-red-700 text-white gap-1">
            <Plus className="w-4 h-4" /> Add Lead
          </Button>
        </div>

        {/* Summary bar */}
        <div className="flex gap-3 overflow-x-auto pb-2">
          {STAGES.filter(s => s.key !== 'lost').map(stage => {
            const stageLeads = leads.filter(l => l.stage === stage.key);
            const value = stageLeads.reduce((s, l) => s + (l.estimated_value || 0), 0);
            return (
              <div key={stage.key} className="flex items-center gap-2 px-3 py-1.5 bg-[#111827] border border-gray-800 rounded-lg shrink-0">
                <span className="text-gray-400 text-xs">{stage.label}</span>
                <span className="text-white text-sm font-bold">{stageLeads.length}</span>
                {value > 0 && <span className="text-green-400 text-xs">${value.toLocaleString()}</span>}
              </div>
            );
          })}
        </div>

        {/* Kanban board */}
        <div className="flex gap-3 overflow-x-auto pb-4" style={{ minHeight: '60vh' }}>
          {STAGES.map(stage => {
            const stageLeads = leads.filter(l => l.stage === stage.key);
            const stageValue = stageLeads.reduce((s, l) => s + (l.estimated_value || 0), 0);

            return (
              <div key={stage.key} className={`shrink-0 w-64 bg-[#0d1117] border border-gray-800 rounded-xl border-t-2 ${stage.color} flex flex-col`}>
                {/* Column header */}
                <div className="p-3 border-b border-gray-800/50">
                  <div className="flex items-center justify-between">
                    <span className="text-white text-sm font-semibold">{stage.label}</span>
                    <span className="text-gray-500 text-xs bg-gray-800 px-2 py-0.5 rounded-full">{stageLeads.length}</span>
                  </div>
                  {stageValue > 0 && (
                    <div className="text-green-400 text-xs mt-1">${stageValue.toLocaleString()}</div>
                  )}
                </div>

                {/* Cards */}
                <div className="flex-1 p-2 space-y-2 overflow-y-auto">
                  {stageLeads.map(lead => (
                    <PipelineCard
                      key={lead.id}
                      lead={lead}
                      stages={STAGES}
                      onMoveStage={moveStage}
                      onEdit={() => { setEditing(lead); setShowForm(true); }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <LeadFormModal open={showForm} onClose={() => { setShowForm(false); setEditing(null); }} onSave={handleSave} lead={editing} contacts={contacts} />
    </CRMLayout>
  );
}

function PipelineCard({ lead, stages, onMoveStage, onEdit }) {
  const [showMoveMenu, setShowMoveMenu] = useState(false);
  const currentIdx = stages.findIndex(s => s.key === lead.stage);

  return (
    <div
      className="bg-[#111827] border border-gray-800 rounded-lg p-3 hover:border-gray-700 transition-colors cursor-pointer group"
      onClick={onEdit}
    >
      <div className="flex items-start justify-between mb-1.5">
        <div className="text-white text-sm font-medium line-clamp-1">{lead.contact_name || 'Unknown'}</div>
        <StatusBadge value={lead.temperature} />
      </div>
      <div className="text-gray-400 text-xs mb-2 line-clamp-1">{lead.service_of_interest}</div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {lead.estimated_value && (
            <span className="text-green-400 text-xs font-medium flex items-center gap-0.5">
              <DollarSign className="w-3 h-3" />{lead.estimated_value.toLocaleString()}
            </span>
          )}
          <StatusBadge value={lead.urgency} />
        </div>
      </div>

      {lead.next_action && (
        <div className="text-gray-500 text-xs mt-2 line-clamp-1">→ {lead.next_action}</div>
      )}

      {/* Quick move buttons */}
      <div className="flex gap-1 mt-2 pt-2 border-t border-gray-800/50 opacity-0 group-hover:opacity-100 transition-opacity" onClick={e => e.stopPropagation()}>
        {currentIdx > 0 && (
          <button
            onClick={() => onMoveStage(lead, stages[currentIdx - 1].key)}
            className="text-xs text-gray-500 hover:text-white px-1.5 py-0.5 rounded bg-gray-800/50 hover:bg-gray-700"
          >
            ← {stages[currentIdx - 1].label}
          </button>
        )}
        {currentIdx < stages.length - 1 && (
          <button
            onClick={() => onMoveStage(lead, stages[currentIdx + 1].key)}
            className="text-xs text-gray-500 hover:text-white px-1.5 py-0.5 rounded bg-gray-800/50 hover:bg-gray-700 ml-auto"
          >
            {stages[currentIdx + 1].label} →
          </button>
        )}
      </div>
    </div>
  );
}