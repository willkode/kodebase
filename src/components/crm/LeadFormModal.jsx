import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Copy, Check } from 'lucide-react';

const defaultForm = {
  contact_id: '', contact_name: '', company_name: '', source: '', source_page: '',
  service_of_interest: '', lead_type: 'inquiry', estimated_value: '',
  urgency: 'medium', stage: 'new', temperature: 'warm', next_action: '', next_followup_date: '', notes: ''
};

export default function LeadFormModal({ open, onClose, onSave, lead, contacts = [] }) {
  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedContact = contacts.find(c => c.id === form.contact_id);
  const leadEmail = selectedContact?.email || '';

  const handleCopyEmail = async () => {
    if (!leadEmail) return;
    try {
      await navigator.clipboard.writeText(leadEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (_e) { /* ignore */ }
  };

  useEffect(() => {
    if (lead) {
      setForm({ ...defaultForm, ...lead, estimated_value: lead.estimated_value || '' });
    } else {
      setForm(defaultForm);
    }
  }, [lead, open]);

  const handleSave = async () => {
    setSaving(true);
    const data = { ...form, estimated_value: form.estimated_value ? Number(form.estimated_value) : null };
    await onSave(data);
    setSaving(false);
    onClose();
  };

  const set = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#111827] border-gray-700 text-white max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-white">{lead ? 'Edit Lead' : 'New Lead'}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <div>
            <Label className="text-gray-400 text-xs">Contact *</Label>
            <Select value={form.contact_id} onValueChange={v => {
              const c = contacts.find(c => c.id === v);
              set('contact_id', v);
              set('contact_name', c?.full_name || c?.first_name || '');
              set('company_name', c?.company_name || '');
            }}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white mt-1"><SelectValue placeholder="Select contact" /></SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                {contacts.map(c => (
                  <SelectItem key={c.id} value={c.id} className="text-gray-200">{c.full_name || c.first_name} {c.email && `(${c.email})`}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {leadEmail && (
              <div className="mt-2 flex items-center gap-2 bg-gray-800/60 border border-gray-700 rounded-md px-3 py-2">
                <span className="text-sm text-gray-200 truncate flex-1">{leadEmail}</span>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleCopyEmail}
                  className="h-7 px-2 border-gray-600 text-gray-200 hover:bg-gray-700 hover:text-white"
                >
                  {copied ? (
                    <><Check className="w-3.5 h-3.5 mr-1" />Copied</>
                  ) : (
                    <><Copy className="w-3.5 h-3.5 mr-1" />Copy</>
                  )}
                </Button>
              </div>
            )}
          </div>
          <div>
            <Label className="text-gray-400 text-xs">Service of Interest *</Label>
            <Input value={form.service_of_interest} onChange={e => set('service_of_interest', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" placeholder="e.g. Kode Sessions, Security Audit" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-gray-400 text-xs">Lead Type</Label>
              <Select value={form.lead_type} onValueChange={v => set('lead_type', v)}>
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white mt-1"><SelectValue /></SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  {['inquiry', 'quote_request', 'booking', 'consultation', 'referral', 'inbound', 'outbound'].map(s => (
                    <SelectItem key={s} value={s} className="text-gray-200 capitalize">{s.replace(/_/g, ' ')}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-gray-400 text-xs">Estimated Value ($)</Label>
              <Input value={form.estimated_value} onChange={e => set('estimated_value', e.target.value)} type="number" className="bg-gray-800 border-gray-700 text-white mt-1" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <Label className="text-gray-400 text-xs">Stage</Label>
              <Select value={form.stage} onValueChange={v => set('stage', v)}>
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white mt-1"><SelectValue /></SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  {['new', 'contacted', 'qualified', 'proposal_sent', 'negotiation', 'won', 'lost'].map(s => (
                    <SelectItem key={s} value={s} className="text-gray-200 capitalize">{s.replace(/_/g, ' ')}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-gray-400 text-xs">Temperature</Label>
              <Select value={form.temperature} onValueChange={v => set('temperature', v)}>
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white mt-1"><SelectValue /></SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  {['hot', 'warm', 'cool', 'cold'].map(s => (
                    <SelectItem key={s} value={s} className="text-gray-200 capitalize">{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-gray-400 text-xs">Urgency</Label>
              <Select value={form.urgency} onValueChange={v => set('urgency', v)}>
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white mt-1"><SelectValue /></SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  {['low', 'medium', 'high', 'critical'].map(s => (
                    <SelectItem key={s} value={s} className="text-gray-200 capitalize">{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label className="text-gray-400 text-xs">Source</Label>
            <Input value={form.source} onChange={e => set('source', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-gray-400 text-xs">Next Action</Label>
              <Input value={form.next_action} onChange={e => set('next_action', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" placeholder="What should happen next?" />
            </div>
            <div>
              <Label className="text-gray-400 text-xs">Follow-up Date</Label>
              <Input type="date" value={form.next_followup_date || ''} onChange={e => set('next_followup_date', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" />
            </div>
          </div>
          <div>
            <Label className="text-gray-400 text-xs">Notes</Label>
            <Textarea value={form.notes} onChange={e => set('notes', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" rows={3} />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={onClose} className="border-gray-700 text-gray-300 hover:bg-gray-800">Cancel</Button>
            <Button onClick={handleSave} disabled={saving || !form.contact_id || !form.service_of_interest} className="bg-red-600 hover:bg-red-700 text-white">
              {saving ? 'Saving...' : lead ? 'Update' : 'Create'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}