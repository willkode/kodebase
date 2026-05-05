import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import CRMLayout from '@/components/crm/CRMLayout';
import StatusBadge from '@/components/crm/StatusBadge';
import EmptyState from '@/components/crm/EmptyState';
import OrderFormModal from '@/components/crm/OrderFormModal';
import { ShoppingCart, Plus, Trash2, Pencil, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import OrderDetailModal from '@/components/crm/OrderDetailModal';
import AllPurchasesTable from '@/components/crm/AllPurchasesTable';

export default function CRMOrders() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [syncing, setSyncing] = useState(false);
  const [syncResult, setSyncResult] = useState(null);
  const qc = useQueryClient();

  const handleSyncPaymentStatus = async () => {
    if (syncing) return;
    setSyncing(true);
    setSyncResult(null);
    try {
      const res = await base44.functions.invoke('syncCrmOrderPaymentStatus', {});
      const data = res?.data || {};
      if (data.error) {
        setSyncResult({ error: data.error });
      } else {
        setSyncResult({
          scanned: data.scanned || 0,
          markedPaid: data.markedPaid || 0,
          markedFailed: data.markedFailed || 0,
          stillPending: data.stillPending || 0,
          skippedNoSquareId: data.skippedNoSquareId || 0,
        });
        qc.invalidateQueries({ queryKey: ['crm-orders'] });
        qc.invalidateQueries({ queryKey: ['all-purchases-serviceorders'] });
        qc.invalidateQueries({ queryKey: ['all-purchases-kodecare'] });
      }
    } catch (err) {
      setSyncResult({ error: err.message || 'Sync failed' });
    } finally {
      setSyncing(false);
    }
  };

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
        <div className="flex items-center justify-end gap-2 flex-wrap">
          <Button
            onClick={handleSyncPaymentStatus}
            disabled={syncing}
            variant="outline"
            className="border-gray-700 text-gray-200 hover:bg-white/5 hover:text-white gap-1 disabled:opacity-60"
          >
            <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
            {syncing ? 'Syncing…' : 'Sync Payment Status'}
          </Button>
        </div>
        {syncResult && (
          <div className={`text-sm rounded-lg px-4 py-3 border ${syncResult.error ? 'bg-red-500/10 border-red-500/30 text-red-300' : 'bg-green-500/10 border-green-500/30 text-green-300'}`}>
            {syncResult.error
              ? `Sync failed: ${syncResult.error}`
              : `Scanned ${syncResult.scanned} pending order(s) — marked paid: ${syncResult.markedPaid}, marked failed: ${syncResult.markedFailed}, still pending: ${syncResult.stillPending}${syncResult.skippedNoSquareId ? `, skipped (no Square id): ${syncResult.skippedNoSquareId}` : ''}.`}
          </div>
        )}

        <AllPurchasesTable />

        <div className="space-y-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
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