import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle2, Mail } from "lucide-react";

/**
 * Compact sidebar newsletter form.
 * Uses the existing `subscribeToNewsletter` backend function (same as FooterSubscribe).
 */
export default function BlogSidebarNewsletter() {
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
        source: 'blog_sidebar',
      });
      if (res.data?.error) {
        setError(res.data.error);
      } else {
        setSuccess(true);
        setEmail('');
      }
    } catch (_err) {
      setError('Something went wrong. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
          <Mail className="w-4 h-4 text-red-400" />
        </div>
        <span className="text-[10px] uppercase tracking-widest text-red-300 font-bold">
          Newsletter
        </span>
      </div>
      <h4 className="text-white font-bold text-base leading-snug mb-2">
        Build smarter on Base44
      </h4>
      <p className="text-gray-400 text-xs leading-relaxed mb-4">
        Weekly tips, prompt drops, and tutorials from Will Kode. No spam.
      </p>

      {success ? (
        <div className="flex items-center gap-2 text-green-400 text-sm">
          <CheckCircle2 className="w-4 h-4" />
          You're subscribed!
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-2">
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-[#0d1117] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
          />
          <Button
            type="submit"
            disabled={submitting}
            className="w-full bg-red-600 hover:bg-red-500 text-white text-xs font-bold py-2.5 rounded-lg"
          >
            {submitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              'Subscribe'
            )}
          </Button>
          {error && <p className="text-red-400 text-xs">{error}</p>}
        </form>
      )}
    </div>
  );
}