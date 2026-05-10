import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import {
  ShoppingCart, ArrowLeft, Loader2, Trash2, AlertTriangle, Send, CheckCircle2,
  Clock, Mail, RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select';
import toast from 'react-hot-toast';
import moment from 'moment';
import NoIndex from '@/components/seo/NoIndex';

const STATUS_COLORS = {
  active: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  abandoned: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  recovered: 'bg-green-500/20 text-green-300 border-green-500/30',
  completed: 'bg-green-500/20 text-green-300 border-green-500/30',
  expired: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

export default function AdminAbandonedCarts() {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState('all');
  const [running, setRunning] = useState(false);

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const { data: carts = [], isLoading } = useQuery({
    queryKey: ['abandoned-carts'],
    queryFn: () => base44.entities.AbandonedCart.list('-last_activity_at', 200),
    enabled: user?.role === 'admin',
  });

  if (user && user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center px-6">
        <div className="text-center">
          <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Admin Access Required</h2>
          <p className="text-gray-400">You need admin permissions to view this page.</p>
        </div>
      </div>
    );
  }

  const filtered = statusFilter === 'all' ? carts : carts.filter((c) => c.status === statusFilter);

  const stats = {
    active: carts.filter((c) => c.status === 'active').length,
    abandoned: carts.filter((c) => c.status === 'abandoned').length,
    recovered: carts.filter((c) => c.status === 'recovered').length,
    expired: carts.filter((c) => c.status === 'expired').length,
    revenue_at_risk:
      carts
        .filter((c) => ['active', 'abandoned'].includes(c.status))
        .reduce((s, c) => s + (c.total_cents || 0), 0) / 100,
    revenue_recovered:
      carts.filter((c) => c.status === 'recovered').reduce((s, c) => s + (c.total_cents || 0), 0) / 100,
  };

  const handleRunReminders = async () => {
    setRunning(true);
    try {
      const res = await base44.functions.invoke('sendAbandonedCartReminders', {});
      if (res.data?.success) {
        toast.success(
          `Sent: ${res.data.sent_1h} (1h) · ${res.data.sent_24h} (24h) · ${res.data.sent_72h} (72h)`
        );
      } else {
        toast.error(res.data?.error || 'Failed to run reminders');
      }
      queryClient.invalidateQueries(['abandoned-carts']);
    } catch (err) {
      toast.error('Error running reminders');
    } finally {
      setRunning(false);
    }
  };

  const handleDelete = async (cart) => {
    if (!confirm(`Delete abandoned cart for ${cart.email}?`)) return;
    await base44.entities.AbandonedCart.delete(cart.id);
    toast.success('Deleted');
    queryClient.invalidateQueries(['abandoned-carts']);
  };

  const handleSendTest = async (cart, stage) => {
    try {
      const res = await base44.functions.invoke('sendAbandonedCartReminders', {
        testCartId: cart.id,
        testStage: stage,
      });
      if (res.data?.success) {
        toast.success(`${stage} test sent to ${cart.email}`);
      } else {
        toast.error(res.data?.error || 'Failed to send test');
      }
    } catch (err) {
      toast.error('Error sending test');
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] py-10 px-6">
      <NoIndex />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <Link to="/Admin" className="text-gray-400 hover:text-white text-sm flex items-center gap-1 mb-2">
              <ArrowLeft className="w-4 h-4" /> Back to Admin
            </Link>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <ShoppingCart className="w-7 h-7 text-red-500" /> Abandoned Carts
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Recover lost sales with automated email reminders at 1h, 24h, and 72h.
            </p>
          </div>
          <Button
            onClick={handleRunReminders}
            disabled={running}
            className="bg-red-600 hover:bg-red-700 text-white gap-2"
          >
            {running ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            Run Reminders Now
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="Active" value={stats.active} icon={<Clock className="w-5 h-5" />} color="text-blue-400" />
          <StatCard label="Abandoned" value={stats.abandoned} icon={<Mail className="w-5 h-5" />} color="text-yellow-400" />
          <StatCard
            label="Revenue at Risk"
            value={`$${stats.revenue_at_risk.toFixed(0)}`}
            icon={<AlertTriangle className="w-5 h-5" />}
            color="text-orange-400"
          />
          <StatCard
            label="Revenue Recovered"
            value={`$${stats.revenue_recovered.toFixed(0)}`}
            icon={<CheckCircle2 className="w-5 h-5" />}
            color="text-green-400"
          />
        </div>

        {/* Filter */}
        <div className="mb-4">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48 bg-[#161b22] border-gray-800 text-white">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent className="bg-[#161b22] border-gray-700">
              <SelectItem value="all" className="text-white">All Statuses</SelectItem>
              <SelectItem value="active" className="text-white">Active</SelectItem>
              <SelectItem value="abandoned" className="text-white">Abandoned</SelectItem>
              <SelectItem value="recovered" className="text-white">Recovered</SelectItem>
              <SelectItem value="completed" className="text-white">Completed</SelectItem>
              <SelectItem value="expired" className="text-white">Expired</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Carts table */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-6 h-6 text-red-500 animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-[#161b22] border border-gray-800 rounded-xl p-10 text-center">
            <ShoppingCart className="w-10 h-10 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">No carts found.</p>
          </div>
        ) : (
          <div className="bg-[#161b22] border border-gray-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#0d1117] border-b border-gray-800">
                  <tr>
                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Customer</th>
                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Items</th>
                    <th className="text-right px-4 py-3 text-gray-400 font-medium">Total</th>
                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Status</th>
                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Reminders</th>
                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Last Activity</th>
                    <th className="text-right px-4 py-3 text-gray-400 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((c) => (
                    <tr key={c.id} className="border-b border-gray-800/50 hover:bg-white/5">
                      <td className="px-4 py-3">
                        <div className="text-white">{c.full_name || '—'}</div>
                        <div className="text-xs text-gray-400 break-all">{c.email}</div>
                      </td>
                      <td className="px-4 py-3 text-gray-300 text-xs max-w-xs">
                        {c.items_summary || `${c.items?.length || 0} items`}
                      </td>
                      <td className="px-4 py-3 text-right text-white font-semibold">
                        ${((c.total_cents || 0) / 100).toFixed(2)}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${STATUS_COLORS[c.status]}`}>
                          {c.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          <ReminderDot sent={c.reminder_1h_sent} label="1h" />
                          <ReminderDot sent={c.reminder_24h_sent} label="24h" />
                          <ReminderDot sent={c.reminder_72h_sent} label="72h" />
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-400 text-xs">
                        {c.last_activity_at ? moment(c.last_activity_at).fromNow() : '—'}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleSendTest(c, '1h')}
                            title="Send 1h test email now"
                            className="border-gray-700 text-gray-300 bg-transparent hover:bg-white/5 text-xs h-7 px-2 gap-1"
                          >
                            <Send className="w-3 h-3" /> Test
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDelete(c)}
                            className="border-red-800/50 text-red-400 bg-transparent hover:bg-red-500/10 text-xs h-7 px-2"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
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
  );
}

function StatCard({ label, value, icon, color }) {
  return (
    <div className="bg-[#161b22] border border-gray-800 rounded-xl p-5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-gray-400 text-sm">{label}</span>
        <span className={color}>{icon}</span>
      </div>
      <div className="text-2xl font-bold text-white">{value}</div>
    </div>
  );
}

function ReminderDot({ sent, label }) {
  return (
    <span
      title={`${label} reminder ${sent ? 'sent' : 'not sent'}`}
      className={`inline-flex items-center justify-center text-[10px] font-bold w-8 h-5 rounded ${
        sent ? 'bg-green-500/20 text-green-300' : 'bg-gray-700/50 text-gray-500'
      }`}
    >
      {label}
    </span>
  );
}