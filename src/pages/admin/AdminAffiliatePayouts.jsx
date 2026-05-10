import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Wallet, CheckCircle2, Pause, RefreshCw } from 'lucide-react';
import SEO from '@/components/SEO';

export default function AdminAffiliatePayouts() {
  const queryClient = useQueryClient();
  const now = new Date();
  const [genMonth, setGenMonth] = useState(String(now.getMonth() + 1));
  const [genYear, setGenYear] = useState(String(now.getFullYear()));
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [paymentRefs, setPaymentRefs] = useState({}); // payout_id -> reference

  const { data: user, isLoading: loadingUser } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const { data: payouts = [], isLoading } = useQuery({
    queryKey: ['admin-payouts'],
    queryFn: () => base44.entities.AffiliatePayout.list('-created_date', 500),
    enabled: user?.role === 'admin',
  });

  const { data: affiliates = [] } = useQuery({
    queryKey: ['admin-affiliates-lookup'],
    queryFn: () => base44.entities.Affiliate.list('-created_date', 1000),
    enabled: user?.role === 'admin',
  });

  const affMap = useMemo(() => {
    const m = {};
    for (const a of affiliates) m[a.id] = a;
    return m;
  }, [affiliates]);

  const filtered = useMemo(() => {
    return payouts.filter((p) => statusFilter === 'all' || p.status === statusFilter);
  }, [payouts, statusFilter]);

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ['admin-payouts'] });
    queryClient.invalidateQueries({ queryKey: ['admin-affiliates-lookup'] });
  };

  const generate = async () => {
    setBusy(true); setError(''); setFeedback(null);
    try {
      const res = await base44.functions.invoke('generateMonthlyAffiliatePayouts', {
        month: Number(genMonth),
        year: Number(genYear),
      });
      if (res?.data?.ok) {
        setFeedback(res.data);
        refresh();
      } else {
        setError(res?.data?.error || 'Failed to generate payouts');
      }
    } catch (e) {
      setError(e?.response?.data?.error || e.message);
    } finally {
      setBusy(false);
    }
  };

  const callPayout = async (payout_id, action, extra = {}) => {
    setBusy(true); setError('');
    try {
      const res = await base44.functions.invoke('managePayout', { payout_id, action, ...extra });
      if (res?.data?.ok) refresh();
      else setError(res?.data?.error || 'Action failed');
    } catch (e) {
      setError(e?.response?.data?.error || e.message);
    } finally {
      setBusy(false);
    }
  };

  if (loadingUser) {
    return <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center"><div className="w-8 h-8 border-4 border-gray-700 border-t-red-500 rounded-full animate-spin" /></div>;
  }

  if (user?.role !== 'admin') {
    return <div className="min-h-screen bg-[#0a0e17] text-white flex items-center justify-center"><div className="text-gray-400">Admin only.</div></div>;
  }

  const months = [
    { v: '1', n: 'January' }, { v: '2', n: 'February' }, { v: '3', n: 'March' },
    { v: '4', n: 'April' }, { v: '5', n: 'May' }, { v: '6', n: 'June' },
    { v: '7', n: 'July' }, { v: '8', n: 'August' }, { v: '9', n: 'September' },
    { v: '10', n: 'October' }, { v: '11', n: 'November' }, { v: '12', n: 'December' },
  ];
  const years = [now.getFullYear() - 1, now.getFullYear(), now.getFullYear() + 1].map(String);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="AdminAffiliatePayouts" title="Affiliate Payouts — Admin" noindex />

      <div className="max-w-7xl mx-auto px-6 py-10">
        <Link to="/admin/affiliates" className="inline-flex items-center text-sm text-gray-400 hover:text-white mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Affiliates
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold">Affiliate Payouts</h1>
            <p className="text-gray-400 text-sm mt-1">Generate monthly payouts and mark them paid after manual transfer.</p>
          </div>
          <Button onClick={refresh} disabled={busy} variant="outline" className="border-gray-700 text-gray-200 hover:bg-white/5">
            <RefreshCw className="w-4 h-4 mr-2" /> Refresh
          </Button>
        </div>

        {/* Generate */}
        <Card className="bg-[#161b22] border-gray-800 mb-6">
          <CardContent className="p-5">
            <div className="text-xs uppercase tracking-wider text-gray-500 mb-3">Generate Monthly Payouts</div>
            <div className="flex flex-wrap items-end gap-3">
              <div>
                <Label className="text-sm text-gray-300">Month</Label>
                <Select value={genMonth} onValueChange={setGenMonth}>
                  <SelectTrigger className="w-40 bg-[#0a0e17] border-gray-700 text-white mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-[#161b22] border-gray-700 text-white">
                    {months.map((m) => <SelectItem key={m.v} value={m.v}>{m.n}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm text-gray-300">Year</Label>
                <Select value={genYear} onValueChange={setGenYear}>
                  <SelectTrigger className="w-32 bg-[#0a0e17] border-gray-700 text-white mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-[#161b22] border-gray-700 text-white">
                    {years.map((y) => <SelectItem key={y} value={y}>{y}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={generate} disabled={busy} className="bg-red-600 hover:bg-red-700 text-white">
                <Wallet className="w-4 h-4 mr-2" /> Generate Payouts
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              Aggregates all approved unpaid conversions in the selected month and creates payout records for affiliates above the $100 minimum.
            </p>
            {feedback && (
              <div className="mt-4 bg-green-500/5 border border-green-500/20 rounded-lg p-3 text-sm">
                <div className="text-green-400 font-medium">Created {feedback.created?.length || 0} payout(s) · Skipped {feedback.skipped?.length || 0}</div>
                {(feedback.skipped || []).length > 0 && (
                  <ul className="text-xs text-gray-400 mt-2 list-disc pl-5">
                    {feedback.skipped.map((s, i) => (
                      <li key={i}>Affiliate {s.affiliate_id}: {s.reason} (${s.total_commission?.toFixed?.(2) || s.total_commission})</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-sm rounded-lg px-4 py-3 mb-5">{error}</div>
        )}

        {/* Filter */}
        <div className="flex justify-end mb-4">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48 bg-[#161b22] border-gray-800 text-white"><SelectValue /></SelectTrigger>
            <SelectContent className="bg-[#161b22] border-gray-700 text-white">
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending_review">Pending Review</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="held">Held</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Payouts table */}
        <Card className="bg-[#161b22] border-gray-800">
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-10 text-center text-gray-500 text-sm">Loading…</div>
            ) : filtered.length === 0 ? (
              <div className="p-10 text-center text-gray-500 text-sm">No payouts found.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-[#0a0e17] text-gray-400 uppercase text-xs">
                    <tr>
                      <th className="text-left px-5 py-3 font-medium">Period</th>
                      <th className="text-left px-5 py-3 font-medium">Affiliate</th>
                      <th className="text-left px-5 py-3 font-medium">Method</th>
                      <th className="text-right px-5 py-3 font-medium">Conv.</th>
                      <th className="text-right px-5 py-3 font-medium">Commission</th>
                      <th className="text-left px-5 py-3 font-medium">Status</th>
                      <th className="text-left px-5 py-3 font-medium">Payment Ref</th>
                      <th className="px-5 py-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((p) => {
                      const aff = affMap[p.affiliate_id];
                      const ref = paymentRefs[p.id] ?? (p.payment_reference || '');
                      return (
                        <tr key={p.id} className="border-t border-gray-800 align-top">
                          <td className="px-5 py-3 text-gray-300 whitespace-nowrap">{p.payout_month}/{p.payout_year}</td>
                          <td className="px-5 py-3">
                            <div className="text-white">{aff?.full_name || p.affiliate_id}</div>
                            <div className="text-xs text-gray-500">{aff?.email}</div>
                            <div className="text-xs text-gray-500 font-mono">{p.payout_email}</div>
                          </td>
                          <td className="px-5 py-3 text-gray-300 capitalize">{p.payout_method}</td>
                          <td className="px-5 py-3 text-right text-gray-300">{p.total_conversions || 0}</td>
                          <td className="px-5 py-3 text-right text-white font-semibold">${(p.total_commission || 0).toFixed(2)}</td>
                          <td className="px-5 py-3"><PayoutBadge status={p.status} /></td>
                          <td className="px-5 py-3">
                            {p.status === 'paid' ? (
                              <span className="text-xs text-gray-400 font-mono">{p.payment_reference || '—'}</span>
                            ) : (
                              <Input
                                value={ref}
                                onChange={(e) => setPaymentRefs((prev) => ({ ...prev, [p.id]: e.target.value }))}
                                placeholder="txn id / cashapp / txid"
                                className="h-8 text-xs bg-[#0a0e17] border-gray-700 text-white w-44"
                              />
                            )}
                          </td>
                          <td className="px-5 py-3 text-right whitespace-nowrap">
                            {p.status !== 'paid' && (
                              <>
                                <Button size="sm" disabled={busy} onClick={() => callPayout(p.id, 'mark_paid', { payment_reference: ref })} className="bg-green-600 hover:bg-green-700 text-white h-7 px-2 text-xs mr-1">
                                  <CheckCircle2 className="w-3 h-3 mr-1" /> Mark Paid
                                </Button>
                                {p.status !== 'held' && (
                                  <Button size="sm" disabled={busy} onClick={() => callPayout(p.id, 'hold')} variant="outline" className="border-orange-500/40 text-orange-300 hover:bg-orange-500/10 h-7 px-2 text-xs">
                                    <Pause className="w-3 h-3 mr-1" /> Hold
                                  </Button>
                                )}
                              </>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function PayoutBadge({ status }) {
  const map = {
    draft: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
    pending_review: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    approved: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    paid: 'bg-green-500/10 text-green-400 border-green-500/20',
    held: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    failed: 'bg-red-500/10 text-red-400 border-red-500/20',
  };
  const cls = map[status] || 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  const label = (status || '').replace('_', ' ');
  return <span className={`text-xs px-2 py-0.5 rounded-full border ${cls} capitalize`}>{label}</span>;
}