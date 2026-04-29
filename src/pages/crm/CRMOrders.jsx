import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import CRMLayout from '@/components/crm/CRMLayout';
import StatusBadge from '@/components/crm/StatusBadge';
import EmptyState from '@/components/crm/EmptyState';
import OrderFormModal from '@/components/crm/OrderFormModal';
import { ShoppingCart, Plus, Trash2, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import OrderDetailModal from '@/components/crm/OrderDetailModal';
import AllPurchasesTable from '@/components/crm/AllPurchasesTable';

export default function CRMOrders() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const qc = useQueryClient();

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['crm-orders'],
    queryFn: () => base44.entities.CRMOrder.list('-created_date', 100)
  });
  const { data: contacts = [] } = useQuery({
    queryKey: ['crm-contacts'],
    queryFn: () => base44.entities.CRMContact.list('-created_date', 200)
  });

  const createMut = useMutation({
    mutationFn: d => base44.entities.CRMOrder.create(d),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-orders'] })
  });
  const updateMut = useMutation({
    mutationFn: ({ id, data }) => base44.entities.CRMOrder.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-orders'] })
  });
  const deleteMut = useMutation({
    mutationFn: id => base44.entities.CRMOrder.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['crm-orders'] })
  });

  const handleSave = async (data) => {
    if (editing) await updateMut.mutateAsync({ id: editing.id, data });
    else await createMut.mutateAsync(data);
  };

  return (
    <CRMLayout>
      <div className="space-y-8">
        <AllPurchasesTable />

        <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-white text-xl font-bold">CRM Orders & Projects</h2>
          <Button onClick={() => { setEditing(null); setShowForm(true); }} className="bg-red-600 hover:bg-red-700 text-white gap-1"><Plus className="w-4 h-4" /> Add Order</Button>
        </div>

        {orders.length === 0 && !isLoading ? (
          <EmptyState icon={ShoppingCart} title="No orders yet" description="Create your first order." actionLabel="Add Order" onAction={() => { setEditing(null); setShowForm(true); }} />
        ) : (
          <div className="bg-[#111827] border border-gray-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left text-gray-500 font-medium px-4 py-3">Contact</th>
                    <th className="text-left text-gray-500 font-medium px-4 py-3">Service</th>
                    <th className="text-left text-gray-500 font-medium px-4 py-3 hidden md:table-cell">Type</th>
                    <th className="text-left text-gray-500 font-medium px-4 py-3">Status</th>
                    <th className="text-right text-gray-500 font-medium px-4 py-3">Value</th>
                    <th className="text-right text-gray-500 font-medium px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id} className="border-b border-gray-800/50 hover:bg-white/5 transition-colors cursor-pointer" onClick={() => setSelectedOrder(o)}>
                      <td className="px-4 py-3">
                        <div className="text-white font-medium">{o.contact_name || 'Unknown'}</div>
                        {o.company_name && <div className="text-gray-500 text-xs">{o.company_name}</div>}
                      </td>
                      <td className="px-4 py-3 text-gray-300">{o.service}</td>
                      <td className="px-4 py-3 hidden md:table-cell text-gray-400">{o.order_type || '—'}</td>
                      <td className="px-4 py-3"><StatusBadge value={o.status} /></td>
                      <td className="px-4 py-3 text-right text-green-400 font-medium">{o.value ? `$${o.value.toLocaleString()}` : '—'}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => { setEditing(o); setShowForm(true); }} className="p-1.5 text-gray-500 hover:text-white"><Pencil className="w-3.5 h-3.5" /></button>
                          <button onClick={() => { if (confirm('Delete?')) deleteMut.mutate(o.id); }} className="p-1.5 text-gray-500 hover:text-red-400"><Trash2 className="w-3.5 h-3.5" /></button>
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
      </div>

      <OrderFormModal open={showForm} onClose={() => { setShowForm(false); setEditing(null); }} onSave={handleSave} order={editing} contacts={contacts} />

      <OrderDetailModal
        open={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        order={selectedOrder}
        contacts={contacts}
        onEdit={() => { setEditing(selectedOrder); setShowForm(true); }}
        onDelete={() => { deleteMut.mutate(selectedOrder.id); setSelectedOrder(null); }}
      />
    </CRMLayout>
  );
}