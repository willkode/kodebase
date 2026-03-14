import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import CRMLayout from '@/components/crm/CRMLayout';
import StatusBadge from '@/components/crm/StatusBadge';
import EmptyState from '@/components/crm/EmptyState';
import ContactFormModal from '@/components/crm/ContactFormModal';
import { Users, Plus, Search, Trash2, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import ContactDetailModal from '@/components/crm/ContactDetailModal';

export default function CRMContacts() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);
  const [search, setSearch] = useState('');
  const qc = useQueryClient();

  const { data: contacts = [], isLoading } = useQuery({
    queryKey: ['crm-contacts'],
    queryFn: () => base44.entities.CRMContact.list('-created_date', 100)
  });

  const createMut = useMutation({
    mutationFn: d => base44.entities.CRMContact.create(d),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-contacts'] })
  });
  const updateMut = useMutation({
    mutationFn: ({ id, data }) => base44.entities.CRMContact.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-contacts'] })
  });
  const deleteMut = useMutation({
    mutationFn: id => base44.entities.CRMContact.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-contacts'] })
  });

  const filtered = contacts.filter(c => {
    const q = search.toLowerCase();
    return !q || [c.full_name, c.first_name, c.last_name, c.email, c.company_name]
      .some(f => f?.toLowerCase().includes(q));
  });

  const handleSave = async (data) => {
    if (editing) {
      await updateMut.mutateAsync({ id: editing.id, data });
    } else {
      await createMut.mutateAsync(data);
    }
  };

  return (
    <CRMLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <h2 className="text-white text-xl font-bold">Contacts</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <Input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search contacts..."
                className="bg-gray-800 border-gray-700 text-white pl-9 w-60"
              />
            </div>
            <Button onClick={() => { setEditing(null); setShowForm(true); }} className="bg-red-600 hover:bg-red-700 text-white gap-1">
              <Plus className="w-4 h-4" /> Add Contact
            </Button>
          </div>
        </div>

        {filtered.length === 0 && !isLoading ? (
          <EmptyState
            icon={Users}
            title="No contacts yet"
            description="Add your first contact to start building your CRM."
            actionLabel="Add Contact"
            onAction={() => { setEditing(null); setShowForm(true); }}
          />
        ) : (
          <div className="bg-[#111827] border border-gray-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left text-gray-500 font-medium px-4 py-3">Name</th>
                    <th className="text-left text-gray-500 font-medium px-4 py-3 hidden md:table-cell">Email</th>
                    <th className="text-left text-gray-500 font-medium px-4 py-3 hidden lg:table-cell">Company</th>
                    <th className="text-left text-gray-500 font-medium px-4 py-3">Status</th>
                    <th className="text-left text-gray-500 font-medium px-4 py-3">Temp</th>
                    <th className="text-right text-gray-500 font-medium px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(c => (
                    <tr key={c.id} className="border-b border-gray-800/50 hover:bg-white/5 transition-colors cursor-pointer" onClick={() => setSelectedContact(c)}>
                      <td className="px-4 py-3">
                        <div className="text-white font-medium hover:text-red-400 transition-colors">
                          {c.full_name || c.first_name}
                        </div>
                        {c.title && <div className="text-gray-500 text-xs">{c.title}</div>}
                      </td>
                      <td className="px-4 py-3 text-gray-400 hidden md:table-cell">{c.email}</td>
                      <td className="px-4 py-3 text-gray-400 hidden lg:table-cell">{c.company_name || '—'}</td>
                      <td className="px-4 py-3"><StatusBadge value={c.status} /></td>
                      <td className="px-4 py-3"><StatusBadge value={c.relationship_temperature} /></td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => { setEditing(c); setShowForm(true); }} className="p-1.5 text-gray-500 hover:text-white transition-colors">
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => { if (confirm('Delete this contact?')) deleteMut.mutate(c.id); }} className="p-1.5 text-gray-500 hover:text-red-400 transition-colors">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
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

      <ContactFormModal
        open={showForm}
        onClose={() => { setShowForm(false); setEditing(null); }}
        onSave={handleSave}
        contact={editing}
      />

      <ContactDetailModal
        open={!!selectedContact}
        onClose={() => setSelectedContact(null)}
        contact={selectedContact}
        onEdit={() => { setEditing(selectedContact); setShowForm(true); }}
        onDelete={() => { deleteMut.mutate(selectedContact.id); setSelectedContact(null); }}
      />
    </CRMLayout>
  );
}