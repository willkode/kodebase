import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import CRMLayout from '@/components/crm/CRMLayout';
import StatusBadge from '@/components/crm/StatusBadge';
import EmptyState from '@/components/crm/EmptyState';
import { Building2, Plus, Search, Trash2, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const defaultForm = { name: '', website: '', industry: '', size: '', city: '', country: '', timezone: '', status: 'prospect', account_health: 'good', account_value: '', notes: '', relationship_summary: '' };

export default function CRMCompanies() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(defaultForm);
  const qc = useQueryClient();

  const { data: companies = [], isLoading } = useQuery({
    queryKey: ['crm-companies'],
    queryFn: () => base44.entities.CRMCompany.list('-created_date', 100)
  });

  const createMut = useMutation({
    mutationFn: d => base44.entities.CRMCompany.create(d),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['crm-companies'] }); setShowForm(false); }
  });
  const updateMut = useMutation({
    mutationFn: ({ id, data }) => base44.entities.CRMCompany.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['crm-companies'] }); setShowForm(false); }
  });
  const deleteMut = useMutation({
    mutationFn: id => base44.entities.CRMCompany.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-companies'] })
  });

  const openForm = (company) => {
    setEditing(company);
    setForm(company ? { ...defaultForm, ...company, account_value: company.account_value || '' } : defaultForm);
    setShowForm(true);
  };

  const handleSave = async () => {
    const data = { ...form, account_value: form.account_value ? Number(form.account_value) : null };
    if (editing) await updateMut.mutateAsync({ id: editing.id, data });
    else await createMut.mutateAsync(data);
  };

  const set = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  const filtered = companies.filter(c => {
    const q = search.toLowerCase();
    return !q || [c.name, c.industry, c.website].some(f => f?.toLowerCase().includes(q));
  });

  return (
    <CRMLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <h2 className="text-white text-xl font-bold">Companies</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." className="bg-gray-800 border-gray-700 text-white pl-9 w-60" />
            </div>
            <Button onClick={() => openForm(null)} className="bg-red-600 hover:bg-red-700 text-white gap-1"><Plus className="w-4 h-4" /> Add Company</Button>
          </div>
        </div>

        {filtered.length === 0 && !isLoading ? (
          <EmptyState icon={Building2} title="No companies yet" description="Add your first company." actionLabel="Add Company" onAction={() => openForm(null)} />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(c => (
              <div key={c.id} className="bg-[#111827] border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-white font-semibold">{c.name}</h3>
                    {c.industry && <p className="text-gray-500 text-xs mt-0.5">{c.industry}</p>}
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => openForm(c)} className="p-1 text-gray-500 hover:text-white"><Pencil className="w-3.5 h-3.5" /></button>
                    <button onClick={() => { if (confirm('Delete?')) deleteMut.mutate(c.id); }} className="p-1 text-gray-500 hover:text-red-400"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <StatusBadge value={c.status} />
                  <StatusBadge value={c.account_health} />
                </div>
                {c.account_value && <p className="text-green-400 text-sm font-medium">${c.account_value.toLocaleString()}</p>}
                {c.website && <p className="text-gray-500 text-xs mt-1 truncate">{c.website}</p>}
              </div>
            ))}
          </div>
        )}
      </div>

      <Dialog open={showForm} onOpenChange={() => setShowForm(false)}>
        <DialogContent className="bg-[#111827] border-gray-700 text-white max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle className="text-white">{editing ? 'Edit Company' : 'New Company'}</DialogTitle></DialogHeader>
          <div className="space-y-4 pt-2">
            <div><Label className="text-gray-400 text-xs">Name *</Label><Input value={form.name} onChange={e => set('name', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-gray-400 text-xs">Website</Label><Input value={form.website} onChange={e => set('website', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" /></div>
              <div><Label className="text-gray-400 text-xs">Industry</Label><Input value={form.industry} onChange={e => set('industry', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" /></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-gray-400 text-xs">Status</Label>
                <Select value={form.status} onValueChange={v => set('status', v)}><SelectTrigger className="bg-gray-800 border-gray-700 text-white mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">{['prospect', 'active_client', 'past_client', 'partner', 'inactive'].map(s => <SelectItem key={s} value={s} className="text-gray-200 capitalize">{s.replace(/_/g, ' ')}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-gray-400 text-xs">Account Health</Label>
                <Select value={form.account_health} onValueChange={v => set('account_health', v)}><SelectTrigger className="bg-gray-800 border-gray-700 text-white mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">{['excellent', 'good', 'fair', 'at_risk', 'poor'].map(s => <SelectItem key={s} value={s} className="text-gray-200 capitalize">{s.replace(/_/g, ' ')}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <div><Label className="text-gray-400 text-xs">Account Value ($)</Label><Input value={form.account_value} onChange={e => set('account_value', e.target.value)} type="number" className="bg-gray-800 border-gray-700 text-white mt-1" /></div>
            <div><Label className="text-gray-400 text-xs">Notes</Label><Textarea value={form.notes} onChange={e => set('notes', e.target.value)} className="bg-gray-800 border-gray-700 text-white mt-1" rows={3} /></div>
            <div className="flex justify-end gap-3 pt-2">
              <Button variant="outline" onClick={() => setShowForm(false)} className="border-gray-700 text-gray-300 hover:bg-gray-800">Cancel</Button>
              <Button onClick={handleSave} disabled={!form.name} className="bg-red-600 hover:bg-red-700 text-white">{editing ? 'Update' : 'Create'}</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </CRMLayout>
  );
}