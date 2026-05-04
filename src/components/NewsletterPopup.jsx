import React, { useState, useEffect } from 'react';
import { X, Mail, Loader2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { base44 } from '@/api/base44Client';
import { trackEvent } from '@/components/GoogleAnalytics';

const STORAGE_KEY = 'kb_newsletter_popup_seen';
const DELAY_MS = 15000;
// Once per visitor — don't show again unless localStorage is cleared

export default function NewsletterPopup({ forceOpen = false, previewMode = false }) {
  const [open, setOpen] = useState(forceOpen);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (forceOpen) {
      setOpen(true);
      return;
    }
    if (typeof window === 'undefined') return;
    try {
      if (localStorage.getItem(STORAGE_KEY)) return;
    } catch (e) {
      return;
    }

    const timer = setTimeout(() => {
      setOpen(true);
    }, DELAY_MS);

    return () => clearTimeout(timer);
  }, [forceOpen]);

  // Track when the popup actually becomes visible (fires once per open).
  useEffect(() => {
    if (!open || previewMode) return;
    try {
      trackEvent('newsletter_popup_view', {
        source: 'popup',
        trigger: forceOpen ? 'manual' : 'timed',
      });
    } catch (_e) { /* non-blocking */ }
  }, [open, previewMode, forceOpen]);

  const markSeen = () => {
    if (previewMode) return;
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch (e) {
      // ignore
    }
  };

  const handleClose = () => {
    if (!previewMode) {
      try {
        trackEvent('newsletter_popup_close', {
          source: 'popup',
          subscribed: success,
        });
      } catch (_e) { /* non-blocking */ }
    }
    markSeen();
    setOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) {
      setError('Please enter your email');
      return;
    }
    if (previewMode) {
      setSuccess(true);
      return;
    }
    setSubmitting(true);
    try {
      const res = await base44.functions.invoke('subscribeToNewsletter', {
        email: email.trim(),
        first_name: firstName.trim(),
        source: 'popup',
      });
      if (res.data?.error) {
        setError(res.data.error);
        setSubmitting(false);
        return;
      }
      try {
        trackEvent('sign_up', {
          method: 'newsletter',
          event_category: 'newsletter',
        });
        trackEvent('newsletter_subscribe', {
          source: 'popup',
        });
      } catch (_e) { /* non-blocking */ }
      setSuccess(true);
      markSeen();
      setTimeout(() => setOpen(false), 2500);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl bg-[#0d1117] border border-gray-800 rounded-2xl shadow-2xl overflow-hidden">
        {/* Close */}
        <button
          onClick={handleClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Top accent */}
        <div className="h-1 bg-gradient-to-r from-red-500 to-orange-500" />

        <div className="grid md:grid-cols-2">
          <div className="hidden md:block relative min-h-[420px] bg-[#161b22] border-r border-gray-800">
            <img
              src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80"
              alt="Newsletter preview"
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-[#0d1117]/80" />
          </div>

          <div className="p-8">
          {success ? (
            <div className="text-center py-6">
              <div className="w-14 h-14 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7 text-green-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">You're in!</h3>
              <p className="text-gray-400 text-sm">Thanks for subscribing. Watch your inbox for updates.</p>
            </div>
          ) : (
            <>
              <div className="w-12 h-12 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Join the KodeBase Newsletter</h3>
              <p className="text-gray-400 text-sm mb-6">
                Get the latest tutorials, prompts, tools, and behind-the-scenes builds — straight to your inbox.
              </p>

              <form onSubmit={handleSubmit} className="space-y-3">
                <Input
                  type="text"
                  placeholder="First name (optional)"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500"
                />
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500"
                />
                {error && (
                  <p className="text-red-400 text-xs">{error}</p>
                )}
                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2.5 gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Subscribing...
                    </>
                  ) : (
                    'Subscribe'
                  )}
                </Button>
                <p className="text-[11px] text-gray-500 text-center pt-1">
                  No spam. Unsubscribe anytime.
                </p>
              </form>
            </>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}