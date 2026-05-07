import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { ChevronDown, Loader2, CheckCircle2 } from 'lucide-react';

export default function FooterSubscribe() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setError('');
    setSubmitting(true);
    try {
      const res = await base44.functions.invoke('subscribeToNewsletter', {
        email: email.trim(),
        source: 'footer',
      });
      if (res.data?.error) {
        setError(res.data.error);
      } else {
        setSuccess(true);
        setEmail('');
      }
    } catch (err) {
      setError('Something went wrong. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-8 border-t border-gray-800/50">
      <div className="w-full sm:max-w-sm">
        <h4 className="font-bold text-white mb-4">Subscribe</h4>
        <p className="text-gray-500 text-sm mb-4">Get the latest updates and news</p>
        {success ? (
          <div className="flex items-center gap-2 text-green-400 text-sm">
            <CheckCircle2 className="w-4 h-4" />
            You're subscribed!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-2">
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-[#1a2332] border border-gray-700 rounded-lg px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
              />
              <Button type="submit" disabled={submitting} className="bg-red-600 hover:bg-red-700 px-4 rounded-lg">
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <ChevronDown className="w-4 h-4 rotate-[-90deg]" />}
              </Button>
            </div>
            {error && <p className="text-red-400 text-xs">{error}</p>}
          </form>
        )}
      </div>
    </div>
  );
}