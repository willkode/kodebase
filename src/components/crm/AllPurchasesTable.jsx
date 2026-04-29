import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import StatusBadge from '@/components/crm/StatusBadge';
import { Package } from 'lucide-react';

// Read-only unified view of all real purchases across product/service entities.
// Sources: ServiceOrder (Stripe checkout) + KodeCareOrder (KodeCare plans).
// Existing CRMOrder management remains untouched below this component on the page.
export default function AllPurchasesTable() {
  const { data: serviceOrders = [], isLoading: l1 } = useQuery({
    queryKey: ['all-purchases-serviceorders'],
    queryFn: () => base44.entities.ServiceOrder.list('-created_date', 200),
  });
  const { data: kodecareOrders = [], isLoading: l2 } = useQuery({
    queryKey: ['all-purchases-kodecare'],
    queryFn: () => base44.entities.KodeCareOrder.list('-created_date', 200),
  });

  const isLoading = l1 || l2;

  const rows = [
    ...serviceOrders.map(o => ({
      id: `so-${o.id}`,
      created_date: o.created_date,
      customer: o.full_name,
      email: o.email,
      product: o.package_name || o.service_type,
      source: 'Service',
      status: o.payment_status,
      fulfillment: o.fulfillment_status,
      value: o.price,
    })),
    ...kodecareOrders.map(o => ({
      id: `kc-${o.id}`,
      created_date: o.created_date,
      customer: o.full_name,
      email: o.email,
      product: o.plan ? `${o.plan} (${o.hours}h)` : 'KodeCare',
      source: 'KodeCare',
      status: o.status,
      fulfillment: '—',
      value: null,
    })),
  ].sort((a, b) => new Date(b.created_date) - new Date(a.created_date));

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Package className="w-4 h-4 text-gray-400" />
          <h2 className="text-white text-xl font-bold">All Purchases</h2>
          <span className="text-gray-500 text-xs">{rows.length} total</span>
        </div>
      </div>

      <div className="bg-[#111827] border border-gray-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left text-gray-500 font-medium px-4 py-3">Date</th>
                <th className="text-left text-gray-500 font-medium px-4 py-3">Customer</th>
                <th className="text-left text-gray-500 font-medium px-4 py-3">Product / Service</th>
                <th className="text-left text-gray-500 font-medium px-4 py-3 hidden md:table-cell">Source</th>
                <th className="text-left text-gray-500 font-medium px-4 py-3">Payment</th>
                <th className="text-left text-gray-500 font-medium px-4 py-3 hidden md:table-cell">Fulfillment</th>
                <th className="text-right text-gray-500 font-medium px-4 py-3">Value</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && (
                <tr><td colSpan={7} className="px-4 py-6 text-center text-gray-500">Loading purchases…</td></tr>
              )}
              {!isLoading && rows.length === 0 && (
                <tr><td colSpan={7} className="px-4 py-6 text-center text-gray-500">No purchases yet.</td></tr>
              )}
              {rows.map(r => (
                <tr key={r.id} className="border-b border-gray-800/50 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 text-gray-400 text-xs whitespace-nowrap">
                    {r.created_date ? new Date(r.created_date).toLocaleDateString() : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-white font-medium">{r.customer || 'Unknown'}</div>
                    {r.email && <div className="text-gray-500 text-xs">{r.email}</div>}
                  </td>
                  <td className="px-4 py-3 text-gray-300">{r.product || '—'}</td>
                  <td className="px-4 py-3 hidden md:table-cell text-gray-400">{r.source}</td>
                  <td className="px-4 py-3"><StatusBadge value={r.status} /></td>
                  <td className="px-4 py-3 hidden md:table-cell text-gray-400">{r.fulfillment}</td>
                  <td className="px-4 py-3 text-right text-green-400 font-medium">
                    {r.value ? `$${Number(r.value).toLocaleString()}` : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}