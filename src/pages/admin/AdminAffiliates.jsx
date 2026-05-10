import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, ArrowRight, Users, Clock, CheckCircle2, DollarSign, Wallet } from 'lucide-react';
import SEO from '@/components/SEO';

export default function AdminAffiliates() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const { data: user, isLoading: loadingUser } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const { data: affiliates = [], isLoading } = useQuery({
    queryKey: ['admin-affiliates'],
    queryFn: () => base44.entities.Affiliate.list('-created_date', 500),
    enabled: user?.role === 'admin',
  });

  const filtered = useMemo(() => {
    return affiliates.filter((a) => {
      if (statusFilter !== 'all' && a.status !== statusFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        const hay = `${a.full_name || ''} ${a.email || ''} ${a.affiliate_code || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [affiliates, search, statusFilter]);

  const stats = useMemo(() => ({
    total: affiliates.length,
    pending: affiliates.filter((a) => a.status === 'pending').length,
    approved: affiliates.filter((a) => a.status === 'approved').length,
    unpaid: affiliates.reduce((sum, a) => sum + Number(a.unpaid_earnings || 0), 0),
    paid: affiliates.reduce((sum, a) => sum + Number(a.paid_earnings || 0), 0),
  }), [affiliates]);

  if (loadingUser) {
    return <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center"><div className="w-8 h-8 border-4 border-gray-700 border-t-red-500 rounded-full animate-spin" /></div>;
  }

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[#0a0e17] text-white flex items-center justify-center px-6">
        <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-8 text-center max-w-md">
          <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
          <p className="text-gray-400 text-sm">Admin only.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="AdminAffiliates" title="Affiliates Admin — KodeBase" noindex />

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Affiliate Management</h1>
            <p className="text-gray-400 text-sm mt-1">Review applications, manage affiliates, track payouts.</p>
          </div>
          <Link to="/admin/affiliates/payouts">
            <Button className="bg-red-600 hover:bg-red-700 text-white">
              <Wallet className="w-4 h-4 mr-2" /> Manage Payouts
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <StatCard icon={Users} color="text-blue-400" bg="bg-blue-500/10" label="Total" value={stats.total} />
          <StatCard icon={Clock} color="text-yellow-400" bg="bg-yellow-500/10" label="Pending" value={stats.pending} />
          <StatCard icon={CheckCircle2} color="text-green-400" bg="bg-green-500/10" label="Approved" value={stats.approved} />
          <StatCard icon={Wallet} color="text-orange-400" bg="bg-orange-500/10" label="Unpaid" value={`$${stats.unpaid.toFixed(2)}`} />
          <StatCard icon={DollarSign} color="text-emerald-400" bg="bg-emerald-500/10" label="Paid Out" value={`$${stats.paid.toFixed(2)}`} />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <Input
              placeholder="Search by name, email, or code…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-[#161b22] border-gray-800 text-white"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-48 bg-[#161b22] border-gray-800 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#161b22] border-gray-700 text-white">
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
              <SelectItem value="suspended">Suspended</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <Card className="bg-[#161b22] border-gray-800">
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-10 text-center text-gray-500 text-sm">Loading…</div>
            ) : filtered.length === 0 ? (
              <div className="p-10 text-center text-gray-500 text-sm">No affiliates match the current filters.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-[#0a0e17] text-gray-400 uppercase text-xs">
                    <tr>
                      <th className="text-left px-5 py-3 font-medium">Name</th>
                      <th className="text-left px-5 py-3 font-medium">Email</th>
                      <th className="text-left px-5 py-3 font-medium">Code</th>
                      <th className="text-left px-5 py-3 font-medium">Country</th>
                      <th className="text-left px-5 py-3 font-medium">Status</th>
                      <th className="text-right px-5 py-3 font-medium">Clicks</th>
                      <th className="text-right px-5 py-3 font-medium">Conv.</th>
                      <th className="text-right px-5 py-3 font-medium">Unpaid</th>
                      <th className="px-5 py-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((a) => (
                      <tr key={a.id} className="border-t border-gray-800 hover:bg-white/[0.02]">
                        <td className="px-5 py-3 text-white">{a.full_name}</td>
                        <td className="px-5 py-3 text-gray-300">{a.email}</td>
                        <td className="px-5 py-3 text-gray-400 font-mono text-xs">{a.affiliate_code}</td>
                        <td className="px-5 py-3 text-gray-400">{a.country}</td>
                        <td className="px-5 py-3"><StatusBadge status={a.status} /></td>
                        <td className="px-5 py-3 text-right text-gray-300">{a.total_clicks || 0}</td>
                        <td className="px-5 py-3 text-right text-gray-300">{a.total_conversions || 0}</td>
                        <td className="px-5 py-3 text-right text-white font-medium">${(a.unpaid_earnings || 0).toFixed(2)}</td>
                        <td className="px-5 py-3 text-right">
                          <Link to={`/admin/affiliates/${a.id}`}>
                            <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                              View <ArrowRight className="w-3 h-3 ml-1" />
                            </Button>
                          </Link>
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

function StatCard({ icon: Icon, color, bg, label, value }) {
  return (
    <Card className="bg-[#161b22] border-gray-800">
      <CardContent className="p-4">
        <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center mb-3`}>
          <Icon className={`w-4 h-4 ${color}`} />
        </div>
        <div className="text-xl font-bold text-white">{value}</div>
        <div className="text-xs text-gray-400 mt-0.5">{label}</div>
      </CardContent>
    </Card>
  );
}

function StatusBadge({ status }) {
  const map = {
    pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    approved: 'bg-green-500/10 text-green-400 border-green-500/20',
    rejected: 'bg-red-500/10 text-red-400 border-red-500/20',
    suspended: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  };
  const cls = map[status] || 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  return <span className={`text-xs px-2 py-0.5 rounded-full border ${cls} capitalize`}>{status}</span>;
}