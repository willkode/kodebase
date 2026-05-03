import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { CheckCircle2, DollarSign, Cookie, Calendar, Globe2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import SEO from '@/components/SEO';
import { trackEvent } from '@/components/GoogleAnalytics';

const PERKS = [
  { icon: DollarSign, title: '10% Commission', desc: 'Earn 10% on every referred sale.' },
  { icon: Cookie, title: '90-Day Cookie', desc: 'Get credit for conversions up to 90 days after the click.' },
  { icon: Calendar, title: 'Monthly Payouts', desc: 'Paid at the end of each month once you hit $100 minimum.' },
  { icon: Globe2, title: 'USA + Canada Only', desc: 'Currently open to applicants in the United States and Canada.' },
];

export default function AffiliateSignup() {
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    country: 'United States',
    state_or_province: '',
    phone: '',
    website: '',
    social_profiles: '',
    audience_description: '',
    promotion_methods: '',
    payout_method: 'paypal',
    payout_email: '',
    terms_accepted: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.terms_accepted) {
      setError('You must accept the affiliate terms.');
      return;
    }
    if (!form.full_name || !form.email || !form.promotion_methods) {
      setError('Please complete all required fields.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await base44.functions.invoke('applyForAffiliate', form);
      if (res?.data?.ok) {
        try {
          trackEvent('sign_up', {
            method: 'affiliate_application',
            event_category: 'affiliate',
          });
          trackEvent('generate_lead', {
            event_category: 'affiliate_form',
            form_name: 'Affiliate Signup',
          });
        } catch (_e) { /* non-blocking */ }
        setSuccess(true);
      } else {
        setError(res?.data?.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setError(err?.response?.data?.error || err?.message || 'Submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#0a0e17] text-white">
        <SEO pageName="AffiliateSignup" title="Affiliate Application Received — KodeBase" />
        <section className="container mx-auto px-6 py-20 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#161b22] border border-gray-800 rounded-2xl p-10 text-center"
          >
            <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-7 h-7 text-green-400" />
            </div>
            <h1 className="text-3xl font-bold mb-3">Application Received</h1>
            <p className="text-gray-400 mb-6">
              Thanks for applying to the KodeBase affiliate program. We'll review your application and email you once it's approved.
            </p>
            <Link to="/">
              <Button className="bg-red-600 hover:bg-red-700 text-white">Back to Home</Button>
            </Link>
          </motion.div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="AffiliateSignup" title="Become a KodeBase Affiliate" />

      {/* Hero */}
      <section className="relative pt-16 pb-12 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/15 rounded-full blur-[120px]" />
        <div className="container mx-auto px-6 relative max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Become a <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">KodeBase Affiliate</span>
          </motion.h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Promote KodeBase services and prompt packages — earn 10% on every referral. USA + Canada only.
          </p>
        </div>
      </section>

      {/* Perks */}
      <section className="container mx-auto px-6 max-w-5xl pb-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PERKS.map((p, i) => (
            <div key={i} className="bg-[#161b22] border border-gray-800 rounded-xl p-5">
              <p.icon className="w-6 h-6 text-red-400 mb-3" />
              <h3 className="text-white font-semibold mb-1">{p.title}</h3>
              <p className="text-gray-400 text-sm">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form */}
      <section className="container mx-auto px-6 max-w-3xl pb-20">
        <form
          onSubmit={handleSubmit}
          className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 md:p-8 space-y-5"
        >
          <h2 className="text-2xl font-bold mb-1">Apply Now</h2>
          <p className="text-gray-400 text-sm mb-4">All applications are reviewed manually. You'll hear back via email.</p>

          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Full name *" htmlFor="full_name">
              <Input id="full_name" required value={form.full_name} onChange={(e) => update('full_name', e.target.value)} className="bg-[#0a0e17] border-gray-700 text-white" />
            </Field>
            <Field label="Email *" htmlFor="email">
              <Input id="email" type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} className="bg-[#0a0e17] border-gray-700 text-white" />
            </Field>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Country *" htmlFor="country">
              <Select value={form.country} onValueChange={(v) => update('country', v)}>
                <SelectTrigger className="bg-[#0a0e17] border-gray-700 text-white"><SelectValue /></SelectTrigger>
                <SelectContent className="bg-[#161b22] border-gray-700 text-white">
                  <SelectItem value="United States">United States</SelectItem>
                  <SelectItem value="Canada">Canada</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field label="State / Province" htmlFor="state_or_province">
              <Input id="state_or_province" value={form.state_or_province} onChange={(e) => update('state_or_province', e.target.value)} className="bg-[#0a0e17] border-gray-700 text-white" />
            </Field>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Phone" htmlFor="phone">
              <Input id="phone" value={form.phone} onChange={(e) => update('phone', e.target.value)} className="bg-[#0a0e17] border-gray-700 text-white" />
            </Field>
            <Field label="Website" htmlFor="website">
              <Input id="website" placeholder="https://" value={form.website} onChange={(e) => update('website', e.target.value)} className="bg-[#0a0e17] border-gray-700 text-white" />
            </Field>
          </div>

          <Field label="Social profile links" htmlFor="social_profiles">
            <Input id="social_profiles" placeholder="X, YouTube, TikTok, LinkedIn, Instagram…" value={form.social_profiles} onChange={(e) => update('social_profiles', e.target.value)} className="bg-[#0a0e17] border-gray-700 text-white" />
          </Field>

          <Field label="Tell us about your audience" htmlFor="audience_description">
            <Textarea id="audience_description" rows={3} value={form.audience_description} onChange={(e) => update('audience_description', e.target.value)} className="bg-[#0a0e17] border-gray-700 text-white" />
          </Field>

          <Field label="How do you plan to promote KodeBase? *" htmlFor="promotion_methods">
            <Textarea id="promotion_methods" required rows={3} value={form.promotion_methods} onChange={(e) => update('promotion_methods', e.target.value)} className="bg-[#0a0e17] border-gray-700 text-white" />
          </Field>

          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Preferred payout method *" htmlFor="payout_method">
              <Select value={form.payout_method} onValueChange={(v) => update('payout_method', v)}>
                <SelectTrigger className="bg-[#0a0e17] border-gray-700 text-white"><SelectValue /></SelectTrigger>
                <SelectContent className="bg-[#161b22] border-gray-700 text-white">
                  <SelectItem value="paypal">PayPal</SelectItem>
                  <SelectItem value="cashapp">CashApp</SelectItem>
                  <SelectItem value="crypto">Crypto</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field label="Payout email / tag / wallet address" htmlFor="payout_email">
              <Input id="payout_email" placeholder="PayPal email, $cashtag, or wallet" value={form.payout_email} onChange={(e) => update('payout_email', e.target.value)} className="bg-[#0a0e17] border-gray-700 text-white" />
            </Field>
          </div>

          <label className="flex items-start gap-3 pt-2 cursor-pointer">
            <Checkbox
              checked={form.terms_accepted}
              onCheckedChange={(v) => update('terms_accepted', !!v)}
              className="mt-0.5 border-gray-600"
            />
            <span className="text-sm text-gray-300">
              I agree to the affiliate program terms: 10% commission, 90-day cookie, $100 minimum payout, paid at end of month, USA/Canada only, no self-referrals or fraudulent traffic.
            </span>
          </label>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-sm rounded-lg px-4 py-3">
              {error}
            </div>
          )}

          <Button
            type="submit"
            disabled={submitting}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-base font-semibold"
          >
            {submitting ? 'Submitting…' : 'Submit Application'}
          </Button>
        </form>
      </section>
    </div>
  );
}

function Field({ label, htmlFor, children }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={htmlFor} className="text-sm text-gray-300">{label}</Label>
      {children}
    </div>
  );
}