import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Mail, Loader2, CheckCircle2, ArrowRight } from "lucide-react";

export default function V2Newsletter() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setError("");
    setSubmitting(true);
    try {
      const res = await base44.functions.invoke("subscribeToNewsletter", {
        email: email.trim(),
        source: "home2_newsletter",
      });
      if (res.data?.error) {
        setError(res.data.error);
      } else {
        setSuccess(true);
        setEmail("");
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-24">
        <div className="relative overflow-hidden rounded-3xl border border-gray-800 bg-[#0d1117]">
          {/* Background glow */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative p-8 md:p-14 grid lg:grid-cols-5 gap-10 items-center">
            {/* LEFT — Pitch */}
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-5 rounded-full bg-red-500/10 border border-red-500/30">
                <Mail className="w-3 h-3 text-red-400" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-red-300">
                  Newsletter
                </span>
              </div>
              <h2 className="font-h2v2 text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-4">
                Senior insights.
                <br />
                <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                  In your inbox.
                </span>
              </h2>
              <p className="font-h2v2 text-base md:text-lg text-gray-400 leading-relaxed max-w-xl">
                Base44 deep-dives, security playbooks, AI architecture patterns, and client lessons — sent only when there's something worth reading. No spam, ever.
              </p>
            </div>

            {/* RIGHT — Form */}
            <div className="lg:col-span-2">
              {success ? (
                <div className="rounded-2xl border border-green-500/30 bg-green-500/5 p-6 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-500/15 border border-green-500/30 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-h2v2 text-white font-bold text-base mb-1">
                      You're subscribed!
                    </h3>
                    <p className="text-sm text-gray-400">
                      Check your inbox — first email lands soon.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <label
                    htmlFor="v2-newsletter-email"
                    className="block text-xs font-semibold text-gray-300 uppercase tracking-wider"
                  >
                    Email address
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      id="v2-newsletter-email"
                      type="email"
                      placeholder="you@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="flex-1 bg-[#161b22] border border-gray-700 rounded-xl px-4 h-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 h-12 px-6 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-red-600/20 hover:shadow-red-600/40 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          Subscribe
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                  {error && (
                    <p className="text-red-400 text-xs">{error}</p>
                  )}
                  <p className="text-[11px] text-gray-500 pt-1">
                    Unsubscribe anytime. Your email stays private.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}