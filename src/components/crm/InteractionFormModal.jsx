import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';

const defaultForm = {
  contact_id: '', contact_name: '', type: 'note', channel: '', summary: '',
  outcome: '', is_meaningful: false, followup_required: false, sentiment: 'neutral'
};

export default function InteractionFormModal({ open, onClose, onSave, interaction, contacts = [], preselectedContactId }) {
  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (interaction) {
      setForm({ ...defaultForm, ...interaction });
    } else {
      setForm({ ...defaultForm, contact_id: preselectedContactId || '' });
    }
  }, [interaction, open, preselectedContactId]);

  const handleSave = async () => {
    setSaving(true);
    await onSave(form);
    setSaving(false);
    onClose();
  };

  const set = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#111827] border-gray-700 text-white max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-white">{interaction ? 'Edit Interaction' : 'Log Interaction'}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <div>
            <Label className="text-gray-400 text-xs">Contact *</Label>
            <Select value={form.contact_id} onValueChange={v => {
              const c = contacts.find(c => c.id === v);
              set('contact_id', v);
              set('contact_name', c?.full_name || c?.first_name || '');
            }}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white mt-1"><SelectValue placeholder="Select contact" /></SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                {contacts.map(c => (
                  <SelectItem key={c.id} value={c.id} className="text-gray-200">{c.full_name || c.first_name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-gray-400 text-xs">Type</Label>
              <Select value={form.type} onValueChange={v => set('type', v)}>
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white mt-1"><SelectValue /></SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  {['email', 'call', 'meeting', 'text', 'note', 'proposal', 'invoice', 'support', 'other'].map(s => (
                    <SelectItem key={s} value={s} className="text-gray-200 capitalize">{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-gray-400 text-xs">Sentiment</Label>
              <Select value={form.sentiment} onValueChange={v => set('sentiment', v)}>
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white mt-1"><SelectValue /></SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  {['positive', 'neutral', 'negative'].map(s => (
                    <SelectItem key={s} value={s} className="text-gray-200 capitalize">{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label className="text-gray-400 text-xs">Summary *</Label>
            <Textarea value={form.summary} onChange={e => set('summary', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" rows={3} placeholder="What happened?" />
          </div>
          <div>
            <Label className="text-gray-400 text-xs">Outcome</Label>
            <Input value={form.outcome} onChange={e => set('outcome', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" />
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Switch checked={form.is_meaningful} onCheckedChange={v => set('is_meaningful', v)} />
              <Label className="text-gray-300 text-sm">Meaningful touch</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={form.followup_required} onCheckedChange={v => set('followup_required', v)} />
              <Label className="text-gray-300 text-sm">Follow-up needed</Label>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={onClose} className="border-gray-700 text-gray-300 hover:bg-gray-800">Cancel</Button>
            <Button onClick={handleSave} disabled={saving || !form.contact_id || !form.summary} className="bg-red-600 hover:bg-red-700 text-white">
              {saving ? 'Saving...' : 'Save'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}