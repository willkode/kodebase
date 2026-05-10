import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ArrowLeft, CheckCircle2, XCircle, Pause, Play, Save } from 'lucide-react';
import SEO from '@/components/SEO';

export default function AdminAffiliateDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [rejectReason, setRejectReason] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  const [commissionRate, setCommissionRate] = useState('');

  const { data: user, isLoading: loadingUser } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const { data: affiliate, isLoading } = useQuery({
    queryKey: ['admin-affiliate', id],
    queryFn: async () => {
      const rows = await base44.entities.Affiliate.filter({ id });
      const a = rows?.[0] || null;
      if (a) {
        setAdminNotes(a.admin_notes || '');
        setCommissionRate(String(a.commission_rate ?? 10));
      }
      return a;
    },
    enabled: !!id && user?.role === 'admin',
  });

  const { data: conversions = [] } = useQuery({
    queryKey: ['admin-affiliate-conversions', id],
    queryFn: () => base44.entities.AffiliateConversion.filter({ affiliate_id: id }, '-created_date', 200),
    enabled: !!id && user?.role === 'admin',
  });

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ['admin-affiliate', id] });
    queryClient.invalidateQueries({ queryKey: ['admin-affiliate-conversions', id] });
    queryClient.invalidateQueries({ queryKey: ['admin-affiliates'] });
  };

  const callManage = async (payload) => {
    setBusy(true); setError('');
    try {
      const res = await base44.functions.invoke('manageAffiliate', { affiliate_id: id, ...payload });
      if (res?.data?.ok) refresh();
      else setError(res?.data?.error || 'Action failed');
    } catch (e) {
      setError(e?.response?.data?.error || e.message);
    } finally {
      setBusy(false);
    }
  };

  const callConversion = async (conversion_id, action, reason = '') => {
    setBusy(true); setError('');
    try {
      const res = await base44.functions.invoke('manageAffiliateConversion', { conversion_id, action, reason });
      if (res?.data?.ok) refresh();
      else setError(res?.data?.error || 'Action failed');
    } catch (e) {
      setError(e?.response?.data?.error || e.message);
    } finally {
      setBusy(false);
    }
  };

  if (loadingUser || isLoading) {
    return <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center"><div className="w-8 h-8 border-4 border-gray-700 border-t-red-500 rounded-full animate-spin" /></div>;
  }

  if (user?.role !== 'admin') {
    return <div className="min-h-screen bg-[#0a0e17] text-white flex items-center justify-center"><div className="text-gray-400">Admin only.</div></div>;
  }

  if (!affiliate) {
    return (
      <div className="min-h-screen bg-[#0a0e17] text-white flex items-center justify-center px-6">
        <div className="text-center">
          <p className="text-gray-400 mb-4">Affiliate not found.</p>
          <Button onClick={() => navigate('/admin/affiliates')} className="bg-red-600 hover:bg-red-700">Back to Affiliates</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="AdminAffiliateDetail" title={`${affiliate.full_name} — Affiliate Admin`} noindex />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <Link to="/admin/affiliates" className="inline-flex items-center text-sm text-gray-400 hover:text-white mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Affiliates
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold">{affiliate.full_name}</h1>
            <p className="text-gray-400 text-sm mt-1">{affiliate.email} · <span className="font-mono text-xs">{affiliate.affiliate_code}</span></p>
          </div>
          <StatusBadge status={affiliate.status} large />
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-sm rounded-lg px-4 py-3 mb-5">{error}</div>
        )}

        {/* Action bar */}
        <Card className="bg-[#161b22] border-gray-800 mb-6">
          <CardContent className="p-5">
            <div className="text-xs uppercase tracking-wider text-gray-500 mb-3">Actions</div>
            <div className="flex flex-wrap gap-2">
              {affiliate.status === 'pending' && (
                <Button onClick={() => callManage({ action: 'approve' })} disabled={busy} className="bg-green-600 hover:bg-green-700 text-white">
                  <CheckCircle2 className="w-4 h-4 mr-2" /> Approve
                </Button>
              )}
              {affiliate.status === 'pending' && (
                <Button onClick={() => callManage({ action: 'reject', reason: rejectReason })} disabled={busy} variant="outline" className="border-red-500/40 text-red-300 hover:bg-red-500/10">
                  <XCircle className="w-4 h-4 mr-2" /> Reject
                </Button>
              )}
              {affiliate.status === 'approved' && (
                <Button onClick={() => callManage({ action: 'suspend' })} disabled={busy} variant="outline" className="border-orange-500/40 text-orange-300 hover:bg-orange-500/10">
                  <Pause className="w-4 h-4 mr-2" /> Suspend
                </Button>
              )}
              {(affiliate.status === 'suspended' || affiliate.status === 'rejected') && (
                <Button onClick={() => callManage({ action: 'reactivate' })} disabled={busy} className="bg-green-600 hover:bg-green-700 text-white">
                  <Play className="w-4 h-4 mr-2" /> Reactivate
                </Button>
              )}
            </div>
            {affiliate.status === 'pending' && (
              <div className="mt-4">
                <Label className="text-sm text-gray-300">Rejection reason (optional)</Label>
                <Input value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} className="mt-1 bg-[#0a0e17] border-gray-700 text-white" placeholder="Reason shown to applicant" />
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Profile */}
          <Card className="bg-[#161b22] border-gray-800 lg:col-span-2">
            <CardContent className="p-5">
              <div className="text-xs uppercase tracking-wider text-gray-500 mb-3">Profile</div>
              <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                <Field label="Country" value={affiliate.country} />
                <Field label="State / Province" value={affiliate.state_or_province} />
                <Field label="Phone" value={affiliate.phone} />
                <Field label="Website" value={affiliate.website} />
                <Field label="Payout Method" value={affiliate.payout_method} cap />
                <Field label="Payout Email" value={affiliate.payout_email} />
                <Field label="Social" value={affiliate.social_profiles} full />
                <Field label="Audience" value={affiliate.audience_description} full />
                <Field label="Promotion Methods" value={affiliate.promotion_methods} full />
              </dl>
            </CardContent>
          </Card>

          {/* Stats */}
          <Card className="bg-[#161b22] border-gray-800">
            <CardContent className="p-5">
              <div className="text-xs uppercase tracking-wider text-gray-500 mb-3">Performance</div>
              <dl className="space-y-3 text-sm">
                <Stat label="Clicks" value={affiliate.total_clicks || 0} />
                <Stat label="Conversions" value={affiliate.total_conversions || 0} />
                <Stat label="Unpaid" value={`$${(affiliate.unpaid_earnings || 0).toFixed(2)}`} />
                <Stat label="Paid Out" value={`$${(affiliate.paid_earnings || 0).toFixed(2)}`} />
                <Stat label="Lifetime" value={`$${(affiliate.total_earnings || 0).toFixed(2)}`} />
              </dl>
            </CardContent>
          </Card>
        </div>

        {/* Commission + notes */}
        <Card className="bg-[#161b22] border-gray-800 mb-6">
          <CardContent className="p-5">
            <div className="text-xs uppercase tracking-wider text-gray-500 mb-3">Commission & Notes</div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <Label className="text-sm text-gray-300">Commission Rate (%)</Label>
                <Input type="number" min="0" step="0.5" value={commissionRate} onChange={(e) => setCommissionRate(e.target.value)} className="mt-1 bg-[#0a0e17] border-gray-700 text-white" />
              </div>
              <div className="sm:col-span-2">
                <Label className="text-sm text-gray-300">Admin Notes</Label>
                <Textarea rows={2} value={adminNotes} onChange={(e) => setAdminNotes(e.target.value)} className="mt-1 bg-[#0a0e17] border-gray-700 text-white" />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button
                onClick={() => callManage({ action: 'update_commission', commission_type: 'percentage', commission_rate: Number(commissionRate) })}
                disabled={busy}
                variant="outline"
                className="border-gray-700 text-gray-200 hover:bg-white/5"
              >
                <Save className="w-4 h-4 mr-2" /> Save Commission
              </Button>
              <Button
                onClick={() => callManage({ action: 'update_notes', admin_notes: adminNotes })}
                disabled={busy}
                variant="outline"
                className="border-gray-700 text-gray-200 hover:bg-white/5"
              >
                <Save className="w-4 h-4 mr-2" /> Save Notes
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Conversions */}
        <h2 className="text-lg font-semibold mb-3">Conversions ({conversions.length})</h2>
        <Card className="bg-[#161b22] border-gray-800">
          <CardContent className="p-0">
            {conversions.length === 0 ? (
              <div className="p-10 text-center text-gray-500 text-sm">No conversions yet.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-[#0a0e17] text-gray-400 uppercase text-xs">
                    <tr>
                      <th className="text-left px-5 py-3 font-medium">Date</th>
                      <th className="text-left px-5 py-3 font-medium">Type</th>
                      <th className="text-left px-5 py-3 font-medium">Customer</th>
                      <th className="text-right px-5 py-3 font-medium">Amount</th>
                      <th className="text-right px-5 py-3 font-medium">Commission</th>
                      <th className="text-left px-5 py-3 font-medium">Status</th>
                      <th className="px-5 py-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {conversions.map((c) => (
                      <tr key={c.id} className="border-t border-gray-800">
                        <td className="px-5 py-3 text-gray-300">
                          {(c.conversion_date || c.created_date) ? new Date(c.conversion_date || c.created_date).toLocaleDateString() : '-'}
                        </td>
                        <td className="px-5 py-3 text-gray-300 capitalize">{c.conversion_type || '-'}</td>
                        <td className="px-5 py-3 text-gray-400 text-xs">{c.referred_customer_email || '-'}</td>
                        <td className="px-5 py-3 text-right text-gray-300">${(c.conversion_amount || 0).toFixed(2)}</td>
                        <td className="px-5 py-3 text-right text-white font-medium">${(c.commission_amount || 0).toFixed(2)}</td>
                        <td className="px-5 py-3"><ConvBadge status={c.status} /></td>
                        <td className="px-5 py-3 text-right whitespace-nowrap">
                          {c.status === 'pending' && (
                            <>
                              <Button size="sm" onClick={() => callConversion(c.id, 'approve')} disabled={busy} className="bg-green-600 hover:bg-green-700 text-white mr-2 h-7 px-2 text-xs">Approve</Button>
                              <Button size="sm" onClick={() => callConversion(c.id, 'reject')} disabled={busy} variant="outline" className="border-red-500/40 text-red-300 hover:bg-red-500/10 h-7 px-2 text-xs">Reject</Button>
                            </>
                          )}
                          {c.status === 'approved' && (
                            <Button size="sm" onClick={() => callConversion(c.id, 'reject', 'Reverted by admin')} disabled={busy} variant="outline" className="border-red-500/40 text-red-300 hover:bg-red-500/10 h-7 px-2 text-xs">Revert</Button>
                          )}
                        </td>
                      </tr>
                    ))}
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

function Field({ label, value, cap, full }) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <dt className="text-xs uppercase tracking-wider text-gray-500 mb-0.5">{label}</dt>
      <dd className={`text-gray-200 ${cap ? 'capitalize' : ''}`}>{value || <span className="text-gray-600">—</span>}</dd>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-gray-800 pb-2 last:border-0 last:pb-0">
      <span className="text-gray-400">{label}</span>
      <span className="text-white font-semibold">{value}</span>
    </div>
  );
}

function StatusBadge({ status, large }) {
  const map = {
    pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    approved: 'bg-green-500/10 text-green-400 border-green-500/20',
    rejected: 'bg-red-500/10 text-red-400 border-red-500/20',
    suspended: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  };
  const cls = map[status] || 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  return <span className={`${large ? 'text-sm px-3 py-1' : 'text-xs px-2 py-0.5'} rounded-full border ${cls} capitalize font-medium`}>{status}</span>;
}

function ConvBadge({ status }) {
  const map = {
    pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    approved: 'bg-green-500/10 text-green-400 border-green-500/20',
    rejected: 'bg-red-500/10 text-red-400 border-red-500/20',
    paid: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  };
  const cls = map[status] || 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  return <span className={`text-xs px-2 py-0.5 rounded-full border ${cls} capitalize`}>{status || 'pending'}</span>;
}