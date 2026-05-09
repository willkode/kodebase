import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Loader2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function PMHero({
  user,
  email,
  setEmail,
  loading,
  error,
  onSubscribe,
  upgradeSuccess,
}) {
  return (
    <section className="relative pt-20 pb-16 overflow-hidden min-h-[70vh] flex items-center">
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8">
            <Sparkles className="w-4 h-4 text-red-400" />
            <span className="text-sm text-gray-300">KodeBase Pro Membership</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white leading-tight">
            Unlimited MVP Mapper{" "}
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              & Prompt Studio.
            </span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-6 leading-relaxed">
            Pro unlocks unlimited use of MVP Mapper and Prompt Studio — the two tools serious builders use every day to plan apps and craft production-grade prompts. Plus every other KodeBase tool, with no cap.
          </p>

          <p className="text-base mb-8 font-medium">
            <span className="bg-white/10 border border-white/10 rounded-full px-4 py-1.5 text-red-400">
              $15/month · Cancel anytime
            </span>
          </p>

          {upgradeSuccess && (
            <div className="max-w-md mx-auto mb-6 p-4 rounded-xl border border-green-500/40 bg-green-500/10 text-green-300 text-sm text-left">
              <span className="inline-flex items-start gap-2">
                <Check className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>
                  Payment received. Your Pro membership is being activated. If you don't see it in a minute,{" "}
                  {user ? "use the Claim Pro form below." : "sign in or create an account, then return here to claim it."}
                </span>
              </span>
            </div>
          )}

          <div className="max-w-md mx-auto">
            {!user && (
              <div className="mb-3 text-left">
                <label htmlFor="pro-email" className="block text-sm font-medium text-gray-300 mb-1.5">
                  Your email
                </label>
                <Input
                  id="pro-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500 h-12"
                />
                <p className="mt-2 text-xs text-gray-500">
                  Use the same email when you sign up after checkout — that's how we apply Pro to your account.
                </p>
              </div>
            )}

            <Button
              onClick={onSubscribe}
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-500 text-white h-12 text-base font-bold uppercase tracking-wide rounded-lg shadow-lg shadow-red-500/25 disabled:opacity-60"
            >
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Starting checkout…
                </span>
              ) : (
                "Subscribe — $15/month"
              )}
            </Button>

            {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

            <p className="mt-3 text-xs text-gray-500">
              Secure checkout via Square. No long-term contract.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}