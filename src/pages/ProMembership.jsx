import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useQuery } from '@tanstack/react-query';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Check, Loader2, ShieldCheck, Sparkles, Zap, Infinity as InfinityIcon, Mail } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const FEATURES = [
  { icon: InfinityIcon, title: 'Unlimited credits', desc: 'No monthly caps on MVP Mapper, Code Review, Prompt Engine, Prompt Analyzer, KodeAudit, or any other tool.' },
  { icon: Zap, title: 'Priority access to new tools', desc: 'Early access to upcoming features and Pro-only utilities as we ship them.' },
  { icon: Sparkles, title: 'Premium prompt library', desc: 'Pro-only prompts and templates from the KodeBase prompt vault.' },
  { icon: ShieldCheck, title: 'Cancel anytime', desc: 'Month-to-month, no contracts. Keep Pro through the end of your billing cycle if you cancel.' },
];

export default function ProMembership() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const location = useLocation();

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  // If signed in, lock the email to their account email.
  useEffect(() => {
    if (user?.email) setEmail(user.email);
  }, [user?.email]);

  const upgradeSuccess = new URLSearchParams(location.search).get('upgrade') === 'success';

  const handleSubscribe = async () => {
    setError('');
    const trimmed = (email || '').trim().toLowerCase();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setLoading(true);
    try {
      const res = await base44.functions.invoke('createProSubscriptionPublic', { email: trimmed });
      const url = res?.data?.url;
      if (!url) {
        setError(res?.data?.error || 'Could not start checkout. Please try again.');
        setLoading(false);
        return;
      }
      window.location.href = url;
    } catch (e) {
      setError(e?.message || 'Could not start checkout. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <Helmet>
        <title>Pro Membership — KodeBase</title>
        <meta name="description" content="Unlock unlimited access to every KodeBase tool for $15/month. Cancel anytime." />
      </Helmet>

      {/* Hero */}
      <section className="container mx-auto px-6 pt-20 pb-12">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/40 bg-red-500/10 text-red-400 text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            KodeBase Pro
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Unlimited tools. <span className="text-red-500">$15/month.</span>
          </h1>
          <p className="text-lg text-gray-400 mb-8">
            Free plan gives you 50 credits a month. Pro removes the cap entirely on every tool — MVP Mapper, Code Review, Prompt Engine, KodeAudit, and everything we ship next.
          </p>

          {upgradeSuccess && (
            <div className="mb-6 p-4 rounded-xl border border-green-500/40 bg-green-500/10 text-green-300 text-sm">
              ✅ Payment received. Your Pro membership is being activated. If you don't see it in a minute,{' '}
              {user ? 'use the Claim Pro form below.' : 'sign in or create an account, then return here to claim it.'}
            </div>
          )}

          <div className="max-w-md mx-auto">
            {!user && (
              <div className="mb-3 text-left">
                <label htmlFor="pro-email" className="block text-sm font-medium text-gray-300 mb-1.5">Your email</label>
                <Input
                  id="pro-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="bg-[#1a2332] border-gray-700 text-white placeholder-gray-500 h-11"
                />
                <p className="mt-2 text-xs text-gray-500">
                  Use the same email when you sign up after checkout — that's how we apply Pro to your account.
                </p>
              </div>
            )}

            <Button
              onClick={handleSubscribe}
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 text-white h-12 text-base font-semibold rounded-lg disabled:opacity-60"
            >
              {loading ? (
                <span className="inline-flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Starting checkout…</span>
              ) : (
                'Subscribe — $15/month'
              )}
            </Button>

            {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

            <p className="mt-3 text-xs text-gray-500">
              Secure checkout via Square. Cancel anytime from your Square account.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-6 pb-16">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-4">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="p-5 rounded-xl bg-[#111827] border border-gray-800">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white mb-1">{f.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA + Claim Pro */}
      <section className="container mx-auto px-6 pb-24">
        <div className="max-w-3xl mx-auto p-8 rounded-2xl bg-gradient-to-br from-red-500/10 to-orange-500/5 border border-red-500/30 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Ready to remove the credit cap?</h2>
          <p className="text-gray-400 mb-6">$15 a month. Cancel whenever. That's it.</p>

          <Button
            onClick={handleSubscribe}
            disabled={loading}
            className="bg-red-600 hover:bg-red-700 text-white h-11 px-8 text-base font-semibold rounded-lg disabled:opacity-60"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Subscribe — $15/month'}
          </Button>

          <div className="mt-8 pt-6 border-t border-gray-800/60 text-left">
            <ClaimProBlock user={user} />
          </div>
        </div>
      </section>
    </div>
  );
}

function ClaimProBlock({ user }) {
  const [claimEmail, setClaimEmail] = useState('');
  const [claiming, setClaiming] = useState(false);
  const [claimResult, setClaimResult] = useState(null);

  if (!user) {
    return (
      <div className="text-center text-sm text-gray-500">
        Already paid but signed up with a different email?{' '}
        <button
          type="button"
          onClick={() => base44.auth.redirectToLogin()}
          className="text-red-400 hover:text-red-300 underline underline-offset-2"
        >
          Sign in
        </button>{' '}
        and we'll help you claim it.
      </div>
    );
  }

  const handleClaim = async () => {
    setClaimResult(null);
    const trimmed = (claimEmail || '').trim().toLowerCase();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setClaimResult({ ok: false, message: 'Please enter the email you used at checkout.' });
      return;
    }
    setClaiming(true);
    try {
      const res = await base44.functions.invoke('claimProMembership', { email: trimmed });
      setClaimResult(res?.data || { ok: false, message: 'Unexpected response.' });
    } catch (e) {
      setClaimResult({ ok: false, message: e?.response?.data?.error || e?.message || 'Claim failed.' });
    } finally {
      setClaiming(false);
    }
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <Mail className="w-4 h-4 text-gray-400" />
        <h3 className="text-sm font-semibold text-white">Already paid? Claim your Pro</h3>
      </div>
      <p className="text-xs text-gray-500 mb-3">
        If you used a different email at checkout than your KodeBase account email, enter the checkout email below and we'll link your subscription to this account ({user.email}).
      </p>
      <div className="flex flex-col sm:flex-row gap-2">
        <Input
          type="email"
          value={claimEmail}
          onChange={(e) => setClaimEmail(e.target.value)}
          placeholder="email@you-used-at-checkout.com"
          className="bg-[#1a2332] border-gray-700 text-white placeholder-gray-500 h-10 flex-1"
        />
        <Button
          onClick={handleClaim}
          disabled={claiming}
          className="bg-white hover:bg-gray-100 text-gray-900 h-10 px-5 font-semibold disabled:opacity-60"
        >
          {claiming ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Claim Pro'}
        </Button>
      </div>
      {claimResult && (
        <div className={`mt-3 p-3 rounded-lg text-sm ${claimResult.ok ? 'bg-green-500/10 border border-green-500/30 text-green-300' : 'bg-red-500/10 border border-red-500/30 text-red-300'}`}>
          {claimResult.ok ? <span className="inline-flex items-center gap-2"><Check className="w-4 h-4" />{claimResult.message}</span> : claimResult.message}
        </div>
      )}
    </div>
  );
}