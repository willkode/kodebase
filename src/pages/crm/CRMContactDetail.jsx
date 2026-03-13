import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import CRMLayout from '@/components/crm/CRMLayout';
import StatusBadge from '@/components/crm/StatusBadge';
import ContactFormModal from '@/components/crm/ContactFormModal';
import InteractionFormModal from '@/components/crm/InteractionFormModal';
import { ArrowLeft, Pencil, Mail, Phone, MapPin, Clock, Star, MessageSquare, Plus, Building2, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import moment from 'moment';

export default function CRMContactDetail() {
  const contactId = new URLSearchParams(window.location.search).get('id') || window.location.pathname.split('/').pop();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [showEdit, setShowEdit] = useState(false);
  const [showInteraction, setShowInteraction] = useState(false);

  const { data: contact, isLoading } = useQuery({
    queryKey: ['crm-contact', contactId],
    queryFn: async () => {
      const all = await base44.entities.CRMContact.list();
      return all.find(c => c.id === contactId);
    },
    enabled: !!contactId
  });

  const { data: interactions = [] } = useQuery({
    queryKey: ['crm-interactions', contactId],
    queryFn: () => base44.entities.CRMInteraction.filter({ contact_id: contactId }, '-created_date', 20),
    enabled: !!contactId
  });

  const { data: leads = [] } = useQuery({
    queryKey: ['crm-leads-contact', contactId],
    queryFn: () => base44.entities.CRMLead.filter({ contact_id: contactId }, '-created_date', 10),
    enabled: !!contactId
  });

  const { data: orders = [] } = useQuery({
    queryKey: ['crm-orders-contact', contactId],
    queryFn: () => base44.entities.CRMOrder.filter({ contact_id: contactId }, '-created_date', 10),
    enabled: !!contactId
  });

  const { data: allContacts = [] } = useQuery({
    queryKey: ['crm-contacts'],
    queryFn: () => base44.entities.CRMContact.list('-created_date', 100)
  });

  const updateMut = useMutation({
    mutationFn: data => base44.entities.CRMContact.update(contactId, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-contact', contactId] })
  });

  const createInteraction = useMutation({
    mutationFn: d => base44.entities.CRMInteraction.create(d),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-interactions', contactId] })
  });

  if (isLoading) {
    return <CRMLayout><div className="flex items-center justify-center py-20"><div className="w-6 h-6 border-2 border-red-500 border-t-transparent rounded-full animate-spin" /></div></CRMLayout>;
  }

  if (!contact) {
    return <CRMLayout><div className="text-center py-20"><p className="text-gray-500">Contact not found.</p><Button onClick={() => navigate('/crm/contacts')} variant="outline" className="mt-4 border-gray-700 text-gray-300">Back to Contacts</Button></div></CRMLayout>;
  }

  return (
    <CRMLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <button onClick={() => navigate('/crm/contacts')} className="mt-1 text-gray-500 hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-white text-2xl font-bold">{contact.full_name || contact.first_name}</h2>
                <StatusBadge value={contact.relationship_temperature} />
                <StatusBadge value={contact.status} />
              </div>
              {contact.title && <p className="text-gray-400 mt-1">{contact.title}{contact.company_name ? ` at ${contact.company_name}` : ''}</p>}
              {contact.pronunciation_guide && <p className="text-gray-600 text-xs mt-1">🗣 Pronounced: {contact.pronunciation_guide}</p>}
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => setShowInteraction(true)} size="sm" className="bg-purple-600/20 text-purple-400 hover:bg-purple-600/30 border border-purple-600/30 gap-1">
              <MessageSquare className="w-3.5 h-3.5" /> Log Interaction
            </Button>
            <Button onClick={() => setShowEdit(true)} size="sm" variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 gap-1">
              <Pencil className="w-3.5 h-3.5" /> Edit
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: Info */}
          <div className="space-y-4">
            <div className="bg-[#111827] border border-gray-800 rounded-xl p-5 space-y-3">
              <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Contact Info</h3>
              {contact.email && <div className="flex items-center gap-2 text-sm"><Mail className="w-4 h-4 text-gray-500" /><span className="text-gray-300">{contact.email}</span></div>}
              {contact.phone && <div className="flex items-center gap-2 text-sm"><Phone className="w-4 h-4 text-gray-500" /><span className="text-gray-300">{contact.phone}</span></div>}
              {(contact.city || contact.country) && <div className="flex items-center gap-2 text-sm"><MapPin className="w-4 h-4 text-gray-500" /><span className="text-gray-300">{[contact.city, contact.country].filter(Boolean).join(', ')}</span></div>}
              {contact.timezone && <div className="flex items-center gap-2 text-sm"><Clock className="w-4 h-4 text-gray-500" /><span className="text-gray-300">{contact.timezone}</span></div>}
              {contact.company_name && <div className="flex items-center gap-2 text-sm"><Building2 className="w-4 h-4 text-gray-500" /><span className="text-gray-300">{contact.company_name}</span></div>}
              {contact.source && <div className="flex items-center gap-2 text-sm"><Globe className="w-4 h-4 text-gray-500" /><span className="text-gray-300">Source: {contact.source}</span></div>}
            </div>

            {contact.pinned_priorities && (
              <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
                <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">What Matters to Them</h3>
                <div className="flex flex-wrap gap-1.5">
                  {contact.pinned_priorities.split(',').map((p, i) => (
                    <span key={i} className="px-2 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full text-xs">
                      {p.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {contact.notes && (
              <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
                <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Notes</h3>
                <p className="text-gray-300 text-sm whitespace-pre-wrap">{contact.notes}</p>
              </div>
            )}
          </div>

          {/* Middle: Timeline */}
          <div className="lg:col-span-2 space-y-4">
            {/* Leads */}
            {leads.length > 0 && (
              <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
                <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Leads</h3>
                <div className="space-y-2">
                  {leads.map(l => (
                    <div key={l.id} className="flex items-center justify-between py-2 px-3 bg-white/5 rounded-lg">
                      <div>
                        <div className="text-white text-sm font-medium">{l.service_of_interest}</div>
                        {l.next_action && <div className="text-gray-500 text-xs mt-0.5">Next: {l.next_action}</div>}
                      </div>
                      <div className="flex items-center gap-2">
                        {l.estimated_value && <span className="text-green-400 text-xs font-medium">${l.estimated_value.toLocaleString()}</span>}
                        <StatusBadge value={l.stage} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Orders */}
            {orders.length > 0 && (
              <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
                <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Orders</h3>
                <div className="space-y-2">
                  {orders.map(o => (
                    <div key={o.id} className="flex items-center justify-between py-2 px-3 bg-white/5 rounded-lg">
                      <div>
                        <div className="text-white text-sm font-medium">{o.service}</div>
                        {o.promises_made && <div className="text-gray-500 text-xs mt-0.5">Promised: {o.promises_made}</div>}
                      </div>
                      <div className="flex items-center gap-2">
                        {o.value && <span className="text-green-400 text-xs font-medium">${o.value.toLocaleString()}</span>}
                        <StatusBadge value={o.status} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Interactions */}
            <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Interaction Timeline</h3>
                <Button onClick={() => setShowInteraction(true)} size="sm" variant="ghost" className="text-gray-400 hover:text-white h-7 gap-1">
                  <Plus className="w-3 h-3" /> Add
                </Button>
              </div>
              {interactions.length === 0 ? (
                <p className="text-gray-600 text-sm py-4">No interactions logged yet.</p>
              ) : (
                <div className="space-y-3">
                  {interactions.map(i => (
                    <div key={i.id} className="flex gap-3 py-2 border-b border-gray-800/50 last:border-0">
                      <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${i.is_meaningful ? 'bg-amber-400' : 'bg-gray-600'}`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <StatusBadge value={i.type} />
                          <StatusBadge value={i.sentiment} />
                          {i.is_meaningful && <span className="text-amber-400 text-xs">★ Meaningful</span>}
                        </div>
                        <p className="text-gray-300 text-sm">{i.summary}</p>
                        {i.outcome && <p className="text-gray-500 text-xs mt-1">Outcome: {i.outcome}</p>}
                        <p className="text-gray-600 text-xs mt-1">{moment(i.created_date).fromNow()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <ContactFormModal
        open={showEdit}
        onClose={() => setShowEdit(false)}
        onSave={d => updateMut.mutateAsync(d)}
        contact={contact}
      />
      <InteractionFormModal
        open={showInteraction}
        onClose={() => setShowInteraction(false)}
        onSave={d => createInteraction.mutateAsync(d)}
        contacts={allContacts}
        preselectedContactId={contactId}
      />
    </CRMLayout>
  );
}