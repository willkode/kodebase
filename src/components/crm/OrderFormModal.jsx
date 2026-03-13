import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const defaultForm = {
  contact_id: '', contact_name: '', company_name: '', order_type: '', service: '',
  value: '', status: 'pending', fulfillment_stage: '', delivery_date: '',
  promises_made: '', handoff_notes: '', notes: ''
};

export default function OrderFormModal({ open, onClose, onSave, order, contacts = [] }) {
  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (order) {
      setForm({ ...defaultForm, ...order, value: order.value || '' });
    } else {
      setForm(defaultForm);
    }
  }, [order, open]);

  const handleSave = async () => {
    setSaving(true);
    const data = { ...form, value: form.value ? Number(form.value) : null };
    await onSave(data);
    setSaving(false);
    onClose();
  };

  const set = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#111827] border-gray-700 text-white max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-white">{order ? 'Edit Order' : 'New Order'}</DialogTitle>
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
                  <SelectItem key={c.id} value={c.id} className="text-gray-200">{c.full_name || c.first_name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-gray-400 text-xs">Service *</Label>
              <Input value={form.service} onChange={e => set('service', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" />
            </div>
            <div>
              <Label className="text-gray-400 text-xs">Order Type</Label>
              <Input value={form.order_type} onChange={e => set('order_type', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-gray-400 text-xs">Value ($)</Label>
              <Input value={form.value} onChange={e => set('value', e.target.value)} type="number" className="bg-gray-800 border-gray-700 text-white mt-1" />
            </div>
            <div>
              <Label className="text-gray-400 text-xs">Status</Label>
              <Select value={form.status} onValueChange={v => set('status', v)}>
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white mt-1"><SelectValue /></SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  {['pending', 'in_progress', 'delivered', 'completed', 'cancelled', 'on_hold'].map(s => (
                    <SelectItem key={s} value={s} className="text-gray-200 capitalize">{s.replace(/_/g, ' ')}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label className="text-gray-400 text-xs">Delivery Date</Label>
            <Input value={form.delivery_date} onChange={e => set('delivery_date', e.target.value)} type="date" className="bg-gray-800 border-gray-700 text-white mt-1" />
          </div>
          <div>
            <Label className="text-gray-400 text-xs">Promises Made</Label>
            <Textarea value={form.promises_made} onChange={e => set('promises_made', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" rows={2} />
          </div>
          <div>
            <Label className="text-gray-400 text-xs">Notes</Label>
            <Textarea value={form.notes} onChange={e => set('notes', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" rows={3} />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={onClose} className="border-gray-700 text-gray-300 hover:bg-gray-800">Cancel</Button>
            <Button onClick={handleSave} disabled={saving || !form.contact_id || !form.service} className="bg-red-600 hover:bg-red-700 text-white">
              {saving ? 'Saving...' : order ? 'Update' : 'Create'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}