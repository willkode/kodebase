import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Copy, CheckCircle2, Clock, XCircle, AlertCircle, DollarSign, MousePointerClick, Target, Wallet } from 'lucide-react';
import SEO from '@/components/SEO';
import AffiliateConciergeLauncher from '@/components/agents/launchers/AffiliateConciergeLauncher';

export default function AffiliateDashboard() {
  const [copied, setCopied] = useState(false);

  const { data: user, isLoading: loadingUser } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const { data: affiliate, isLoading: loadingAffiliate } = useQuery({
    queryKey: ['affiliate-self', user?.email],
    queryFn: async () => {
      if (!user?.email) return null;
      const matches = await base44.entities.Affiliate.filter({ email: user.email });
      return matches?.[0] || null;
    },
    enabled: !!user?.email,
  });

  const { data: conversions = [] } = useQuery({
    queryKey: ['affiliate-conversions', affiliate?.id],
    queryFn: () => base44.entities.AffiliateConversion.filter({ affiliate_id: affiliate.id }, '-created_date', 100),
    enabled: !!affiliate?.id && affiliate?.status === 'approved',
  });

  const referralUrl = useMemo(() => {
    if (!affiliate?.affiliate_code) return '';
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://kodebase.us';
    return `${origin}/?ref=${affiliate.affiliate_code}`;
  }, [affiliate?.affiliate_code]);

  const handleCopy = async () => {
    if (!referralUrl) return;
    try {
      await navigator.clipboard.writeText(referralUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* ignore */ }
  };

  if (loadingUser || loadingAffiliate) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-700 border-t-red-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <StateScreen
        icon={AlertCircle}
        iconColor="text-red-400"
        bg="bg-red-500/10"
        title="Sign in required"
        message="You need to sign in to view your affiliate dashboard."
        action={<Button onClick={() => base44.auth.redirectToLogin()} className="bg-red-600 hover:bg-red-700 text-white">Sign In</Button>}
      />
    );
  }

  if (!affiliate) {
    return (
      <StateScreen
        icon={AlertCircle}
        iconColor="text-yellow-400"
        bg="bg-yellow-500/10"
        title="No affiliate application found"
        message="You haven't applied to the KodeBase affiliate program yet."
        action={<Link to="/affiliate"><Button className="bg-red-600 hover:bg-red-700 text-white">Apply Now</Button></Link>}
      />
    );
  }

  if (affiliate.status === 'pending') {
    return (
      <StateScreen
        icon={Clock}
        iconColor="text-yellow-400"
        bg="bg-yellow-500/10"
        title="Application Pending Review"
        message="Your affiliate application is being reviewed. We'll email you as soon as it's approved."
      />
    );
  }

  if (affiliate.status === 'rejected') {
    return (
      <StateScreen
        icon={XCircle}
        iconColor="text-red-400"
        bg="bg-red-500/10"
        title="Application Not Approved"
        message={affiliate.rejection_reason || 'Your affiliate application was not approved at this time.'}
      />
    );
  }

  if (affiliate.status === 'suspended') {
    return (
      <StateScreen
        icon={XCircle}
        iconColor="text-orange-400"
        bg="bg-orange-500/10"
        title="Account Suspended"
        message={affiliate.admin_notes || 'Your affiliate account has been suspended. Please contact support.'}
      />
    );
  }

  // Approved dashboard
  const stats = [
    { label: 'Total Clicks', value: affiliate.total_clicks || 0, icon: MousePointerClick, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { label: 'Conversions', value: affiliate.total_conversions || 0, icon: Target, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { label: 'Unpaid Earnings', value: `$${(affiliate.unpaid_earnings || 0).toFixed(2)}`, icon: Wallet, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
    { label: 'Lifetime Earnings', value: `$${(affiliate.total_earnings || 0).toFixed(2)}`, icon: DollarSign, color: 'text-green-400', bg: 'bg-green-500/10' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="AffiliateDashboard" title="Affiliate Dashboard — KodeBase" noindex />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-1">Affiliate Dashboard</h1>
          <p className="text-gray-400 text-sm mb-8">
            Welcome back, {affiliate.full_name}. {affiliate.commission_rate}% commission · 90-day cookie · ${100} minimum payout.
          </p>

          {/* Referral link */}
          <Card className="bg-[#161b22] border-gray-800 mb-8">
            <CardContent className="p-6">
              <div className="text-xs uppercase tracking-wider text-gray-500 mb-2">Your Referral Link</div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Input
                  readOnly
                  value={referralUrl}
                  className="bg-[#0a0e17] border-gray-700 text-white font-mono text-sm"
                />
                <Button
                  onClick={handleCopy}
                  className="bg-red-600 hover:bg-red-700 text-white shrink-0"
                >
                  {copied ? <CheckCircle2 className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                  {copied ? 'Copied!' : 'Copy Link'}
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-3">
                Share this link. Anyone who clicks it will be tracked for 90 days. You earn {affiliate.commission_rate}% on every conversion.
              </p>
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((s, i) => (
              <Card key={i} className="bg-[#161b22] border-gray-800">
                <CardContent className="p-5">
                  <div className={`w-10 h-10 rounded-lg ${s.bg} flex items-center justify-center mb-3`}>
                    <s.icon className={`w-5 h-5 ${s.color}`} />
                  </div>
                  <div className="text-2xl font-bold text-white">{s.value}</div>
                  <div className="text-xs text-gray-400 mt-1">{s.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Conversions */}
          <h2 className="text-lg font-semibold mb-3">Recent Conversions</h2>
          <Card className="bg-[#161b22] border-gray-800">
            <CardContent className="p-0">
              {conversions.length === 0 ? (
                <div className="p-10 text-center text-gray-500 text-sm">
                  No conversions yet. Start sharing your link!
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-[#0a0e17] text-gray-400 uppercase text-xs">
                      <tr>
                        <th className="text-left px-5 py-3 font-medium">Date</th>
                        <th className="text-left px-5 py-3 font-medium">Type</th>
                        <th className="text-right px-5 py-3 font-medium">Amount</th>
                        <th className="text-right px-5 py-3 font-medium">Commission</th>
                        <th className="text-left px-5 py-3 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {conversions.map((c) => (
                        <tr key={c.id} className="border-t border-gray-800">
                          <td className="px-5 py-3 text-gray-300">
                            {c.conversion_date ? new Date(c.conversion_date).toLocaleDateString() : '-'}
                          </td>
                          <td className="px-5 py-3 text-gray-300 capitalize">{c.conversion_type || '-'}</td>
                          <td className="px-5 py-3 text-right text-gray-300">${(c.conversion_amount || 0).toFixed(2)}</td>
                          <td className="px-5 py-3 text-right text-white font-medium">${(c.commission_amount || 0).toFixed(2)}</td>
                          <td className="px-5 py-3"><StatusBadge status={c.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
      <AffiliateConciergeLauncher />
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    approved: 'bg-green-500/10 text-green-400 border-green-500/20',
    rejected: 'bg-red-500/10 text-red-400 border-red-500/20',
    paid: 'bg-green-500/10 text-green-400 border-green-500/20',
  };
  const cls = map[status] || 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  return <span className={`text-xs px-2 py-0.5 rounded-full border ${cls} capitalize`}>{status || 'pending'}</span>;
}

function StateScreen({ icon: Icon, iconColor, bg, title, message, action }) {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white flex items-center justify-center px-6">
      <SEO pageName="AffiliateDashboard" title="Affiliate Dashboard — KodeBase" noindex />
      <div className="max-w-md w-full bg-[#161b22] border border-gray-800 rounded-2xl p-8 text-center">
        <div className={`w-14 h-14 rounded-full ${bg} flex items-center justify-center mx-auto mb-5`}>
          <Icon className={`w-7 h-7 ${iconColor}`} />
        </div>
        <h1 className="text-2xl font-bold mb-2">{title}</h1>
        <p className="text-gray-400 mb-6 text-sm">{message}</p>
        {action}
      </div>
    </div>
  );
}