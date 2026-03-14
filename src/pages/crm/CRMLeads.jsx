import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import CRMLayout from '@/components/crm/CRMLayout';
import StatusBadge from '@/components/crm/StatusBadge';
import EmptyState from '@/components/crm/EmptyState';
import LeadFormModal from '@/components/crm/LeadFormModal';
import { Target, Plus, Trash2, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LeadDetailModal from '@/components/crm/LeadDetailModal';

export default function CRMLeads() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [selectedLead, setSelectedLead] = useState(null);
  const qc = useQueryClient();

  const { data: leads = [], isLoading } = useQuery({
    queryKey: ['crm-leads'],
    queryFn: () => base44.entities.CRMLead.list('-created_date', 100)
  });
  const { data: contacts = [] } = useQuery({
    queryKey: ['crm-contacts'],
    queryFn: () => base44.entities.CRMContact.list('-created_date', 200)
  });

  const createMut = useMutation({
    mutationFn: d => base44.entities.CRMLead.create(d),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-leads'] })
  });
  const updateMut = useMutation({
    mutationFn: ({ id, data }) => base44.entities.CRMLead.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-leads'] })
  });
  const deleteMut = useMutation({
    mutationFn: id => base44.entities.CRMLead.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-leads'] })
  });

  const handleSave = async (data) => {
    if (editing) await updateMut.mutateAsync({ id: editing.id, data });
    else await createMut.mutateAsync(data);
  };

  const stages = ['new', 'contacted', 'qualified', 'proposal_sent', 'negotiation', 'won', 'lost'];

  return (
    <CRMLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-white text-xl font-bold">Leads</h2>
          <Button onClick={() => { setEditing(null); setShowForm(true); }} className="bg-red-600 hover:bg-red-700 text-white gap-1"><Plus className="w-4 h-4" /> Add Lead</Button>
        </div>

        {leads.length === 0 && !isLoading ? (
          <EmptyState icon={Target} title="No leads yet" description="Create your first lead." actionLabel="Add Lead" onAction={() => { setEditing(null); setShowForm(true); }} />
        ) : (
          <div className="bg-[#111827] border border-gray-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left text-gray-500 font-medium px-4 py-3">Contact</th>
                    <th className="text-left text-gray-500 font-medium px-4 py-3">Service</th>
                    <th className="text-left text-gray-500 font-medium px-4 py-3 hidden md:table-cell">Type</th>
                    <th className="text-left text-gray-500 font-medium px-4 py-3">Stage</th>
                    <th className="text-left text-gray-500 font-medium px-4 py-3 hidden lg:table-cell">Temp</th>
                    <th className="text-right text-gray-500 font-medium px-4 py-3">Value</th>
                    <th className="text-right text-gray-500 font-medium px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map(l => (
                    <tr key={l.id} className="border-b border-gray-800/50 hover:bg-white/5 transition-colors cursor-pointer" onClick={() => setSelectedLead(l)}>
                      <td className="px-4 py-3">
                        <div className="text-white font-medium">{l.contact_name || 'Unknown'}</div>
                        {l.company_name && <div className="text-gray-500 text-xs">{l.company_name}</div>}
                      </td>
                      <td className="px-4 py-3 text-gray-300">{l.service_of_interest}</td>
                      <td className="px-4 py-3 hidden md:table-cell"><StatusBadge value={l.lead_type} /></td>
                      <td className="px-4 py-3"><StatusBadge value={l.stage} /></td>
                      <td className="px-4 py-3 hidden lg:table-cell"><StatusBadge value={l.temperature} /></td>
                      <td className="px-4 py-3 text-right text-green-400 font-medium">{l.estimated_value ? `$${l.estimated_value.toLocaleString()}` : '—'}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => { setEditing(l); setShowForm(true); }} className="p-1.5 text-gray-500 hover:text-white"><Pencil className="w-3.5 h-3.5" /></button>
                          <button onClick={() => { if (confirm('Delete?')) deleteMut.mutate(l.id); }} className="p-1.5 text-gray-500 hover:text-red-400"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <LeadFormModal open={showForm} onClose={() => { setShowForm(false); setEditing(null); }} onSave={handleSave} lead={editing} contacts={contacts} />

      <LeadDetailModal
        open={!!selectedLead}
        onClose={() => setSelectedLead(null)}
        lead={selectedLead}
        onEdit={() => { setEditing(selectedLead); setShowForm(true); }}
        onDelete={() => { deleteMut.mutate(selectedLead.id); setSelectedLead(null); }}
      />
    </CRMLayout>
  );
}