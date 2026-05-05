import React, { useState, useEffect } from 'react';
import { X, Mail, Loader2, UserPlus } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { trackEvent } from '@/components/GoogleAnalytics';

export default function PromptEmailGateModal({ open, onClose, onSubscribed, promptSlug, promptTitle }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setEmail('');
    setError('');
    setLoading(false);
    try {
      trackEvent('prompt_email_gate_open', {
        prompt_slug: promptSlug,
        prompt_title: promptTitle,
      });
    } catch (_e) { /* non-blocking */ }

    // Auto-bypass for logged-in users
    (async () => {
      try {
        const authed = await base44.auth.isAuthenticated();
        if (!authed) return;
        const me = await base44.auth.me();
        if (me?.email) {
          try {
            localStorage.setItem('kb_prompt_gate_email', me.email);
            localStorage.setItem('kb_prompt_gate_subscribed', '1');
          } catch (_e) { /* non-blocking */ }
          try {
            trackEvent('prompt_email_gate_auto_unlock', {
              prompt_slug: promptSlug,
              prompt_title: promptTitle,
            });
          } catch (_e) { /* non-blocking */ }
          onSubscribed?.(me.email);
        }
      } catch (_e) { /* not logged in — show gate */ }
    })();
  }, [open, promptSlug, promptTitle, onSubscribed]);

  const handleSignIn = () => {
    try {
      trackEvent('prompt_email_gate_signin_click', {
        prompt_slug: promptSlug,
        prompt_title: promptTitle,
      });
    } catch (_e) { /* non-blocking */ }
    base44.auth.redirectToLogin();
  };

  const handleClose = (reason = 'close') => {
    try {
      trackEvent('prompt_email_gate_close', {
        prompt_slug: promptSlug,
        prompt_title: promptTitle,
        close_reason: reason,
      });
    } catch (_e) { /* non-blocking */ }
    onClose?.();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed || !emailRegex.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await base44.functions.invoke('subscribeToNewsletter', {
        email: trimmed,
        source: 'prompt_copy_gate',
      });
      if (res?.data?.error) {
        setError(res.data.error);
        setLoading(false);
        return;
      }
      try {
        trackEvent('prompt_email_gate_subscribe', {
          prompt_slug: promptSlug,
          prompt_title: promptTitle,
          already_subscribed: !!res?.data?.already_subscribed,
        });
      } catch (_e) { /* non-blocking */ }

      try {
        localStorage.setItem('kb_prompt_gate_email', trimmed);
        localStorage.setItem('kb_prompt_gate_subscribed', '1');
      } catch (_e) { /* non-blocking */ }

      onSubscribed?.(trimmed);
    } catch (err) {
      setError('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => handleClose('backdrop')}>
      <div
        className="relative w-full max-w-md bg-[#161b22] border border-gray-800 rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => handleClose('x_button')}
          className="absolute top-3 right-3 p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center">
              <Mail className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Get the prompt + free updates</h3>
              <p className="text-xs text-gray-400">Subscribe to unlock copy</p>
            </div>
          </div>

          <p className="text-sm text-gray-300 mb-5 leading-relaxed">
            Drop your email to copy this prompt and get new prompts, tools, and Base44 tips from Will Kode straight to your inbox.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="email"
              required
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-[#0d1117] border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
              disabled={loading}
            />
            {error && (
              <p className="text-xs text-red-400">{error}</p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm px-4 py-3 rounded-lg transition-colors"
            >
              {loading ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Subscribing...</>
              ) : (
                <>Subscribe & Copy Prompt</>
              )}
            </button>
            <p className="text-[11px] text-gray-500 text-center">
              No spam. Unsubscribe anytime.
            </p>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-gray-800" />
            <span className="text-[11px] uppercase tracking-wider text-gray-500">or</span>
            <div className="flex-1 h-px bg-gray-800" />
          </div>

          <button
            type="button"
            onClick={handleSignIn}
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#0d1117] hover:bg-[#11161f] border border-gray-700 hover:border-gray-600 text-white font-semibold text-sm px-4 py-3 rounded-lg transition-colors disabled:opacity-60"
          >
            <UserPlus className="w-4 h-4" />
            Sign in / create a free account
          </button>
          <p className="text-[11px] text-gray-500 text-center mt-2">
            Free accounts unlock all prompts and get future updates.
          </p>
        </div>
      </div>
    </div>
  );
}