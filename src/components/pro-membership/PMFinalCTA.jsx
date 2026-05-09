import React from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PMFinalCTA({ onSubscribe, loading }) {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-600/15 to-orange-600/10 border border-red-500/30 p-8 md:p-12 text-center">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-red-600/20 rounded-full blur-[120px] pointer-events-none" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Stop wasting credits. Start shipping.
            </h2>
            <p className="text-gray-300 mb-8 text-base md:text-lg">
              $15 a month. Cancel whenever. Every tool, every future tool, no caps. That's it.
            </p>
            <Button
              onClick={onSubscribe}
              disabled={loading}
              className="bg-red-600 hover:bg-red-500 text-white h-12 px-10 text-base font-bold uppercase tracking-wide rounded-lg shadow-lg shadow-red-500/25 disabled:opacity-60"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Get Unlimited Access — $15/month"}
            </Button>
            <p className="mt-4 text-xs text-gray-400">
              Secure Square checkout. Cancel in one click.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}