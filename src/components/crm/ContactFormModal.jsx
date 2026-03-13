import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const defaultForm = {
  first_name: '', last_name: '', email: '', phone: '', company_name: '',
  title: '', timezone: '', city: '', country: '',
  preferred_contact_method: 'email', status: 'prospect',
  relationship_temperature: 'warm', source: '', notes: '', pronunciation_guide: '', pinned_priorities: ''
};

export default function ContactFormModal({ open, onClose, onSave, contact, companies = [] }) {
  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (contact) {
      setForm({ ...defaultForm, ...contact });
    } else {
      setForm(defaultForm);
    }
  }, [contact, open]);

  const handleSave = async () => {
    setSaving(true);
    await onSave({
      ...form,
      full_name: `${form.first_name} ${form.last_name}`.trim()
    });
    setSaving(false);
    onClose();
  };

  const set = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#111827] border-gray-700 text-white max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-white">{contact ? 'Edit Contact' : 'New Contact'}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-gray-400 text-xs">First Name *</Label>
              <Input value={form.first_name} onChange={e => set('first_name', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" />
            </div>
            <div>
              <Label className="text-gray-400 text-xs">Last Name</Label>
              <Input value={form.last_name} onChange={e => set('last_name', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" />
            </div>
          </div>
          <div>
            <Label className="text-gray-400 text-xs">Email *</Label>
            <Input value={form.email} onChange={e => set('email', e.target.value)} type="email" className="bg-gray-800 border-gray-700 text-white mt-1" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-gray-400 text-xs">Phone</Label>
              <Input value={form.phone} onChange={e => set('phone', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" />
            </div>
            <div>
              <Label className="text-gray-400 text-xs">Job Title</Label>
              <Input value={form.title} onChange={e => set('title', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" />
            </div>
          </div>
          <div>
            <Label className="text-gray-400 text-xs">Company</Label>
            <Input value={form.company_name} onChange={e => set('company_name', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" placeholder="Company name" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-gray-400 text-xs">Status</Label>
              <Select value={form.status} onValueChange={v => set('status', v)}>
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white mt-1"><SelectValue /></SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  {['active', 'inactive', 'prospect', 'client', 'past_client'].map(s => (
                    <SelectItem key={s} value={s} className="text-gray-200 capitalize">{s.replace(/_/g, ' ')}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-gray-400 text-xs">Temperature</Label>
              <Select value={form.relationship_temperature} onValueChange={v => set('relationship_temperature', v)}>
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white mt-1"><SelectValue /></SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  {['hot', 'warm', 'active', 'stalled', 'drifting', 'cold', 'at_risk', 'champion'].map(s => (
                    <SelectItem key={s} value={s} className="text-gray-200 capitalize">{s.replace(/_/g, ' ')}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <Label className="text-gray-400 text-xs">City</Label>
              <Input value={form.city} onChange={e => set('city', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" />
            </div>
            <div>
              <Label className="text-gray-400 text-xs">Country</Label>
              <Input value={form.country} onChange={e => set('country', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" />
            </div>
            <div>
              <Label className="text-gray-400 text-xs">Timezone</Label>
              <Input value={form.timezone} onChange={e => set('timezone', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" placeholder="e.g. America/New_York" />
            </div>
          </div>
          <div>
            <Label className="text-gray-400 text-xs">Source</Label>
            <Input value={form.source} onChange={e => set('source', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" placeholder="How did they find you?" />
          </div>
          <div>
            <Label className="text-gray-400 text-xs">Pronunciation Guide</Label>
            <Input value={form.pronunciation_guide} onChange={e => set('pronunciation_guide', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" placeholder='e.g. Nguyen = "win"' />
          </div>
          <div>
            <Label className="text-gray-400 text-xs">What Matters to Them</Label>
            <Input value={form.pinned_priorities} onChange={e => set('pinned_priorities', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" placeholder="SEO, speed, cost control..." />
          </div>
          <div>
            <Label className="text-gray-400 text-xs">Notes</Label>
            <Textarea value={form.notes} onChange={e => set('notes', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" rows={3} />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={onClose} className="border-gray-700 text-gray-300 hover:bg-gray-800">Cancel</Button>
            <Button onClick={handleSave} disabled={saving || !form.first_name || !form.email} className="bg-red-600 hover:bg-red-700 text-white">
              {saving ? 'Saving...' : contact ? 'Update' : 'Create'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}