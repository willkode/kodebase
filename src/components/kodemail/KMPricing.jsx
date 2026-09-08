import React from "react";
import { ArrowRight } from "lucide-react";
import AddToCartButton from "@/components/services/AddToCartButton";
import {
  KODEMAIL_PRICE,
  KODEMAIL_ORIGINAL_PRICE,
  KODEMAIL_PRICE_CENTS,
  KODEMAIL_TAGLINE,
} from "@/lib/kodemail";

export default function KMPricing() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-xl mx-auto bg-[#111827] border border-gray-800 rounded-2xl p-8 text-center">
          <div className="inline-block text-[10px] font-bold uppercase tracking-wider bg-red-500/15 text-red-300 border border-red-500/30 px-2 py-0.5 rounded-full mb-4">
            Launch Price
          </div>
          <div className="flex items-end justify-center gap-3 mb-2">
            <span className="text-gray-500 line-through text-xl">${KODEMAIL_ORIGINAL_PRICE}</span>
            <span className="text-5xl font-bold text-white leading-none">${KODEMAIL_PRICE}</span>
          </div>
          <div className="text-xs text-gray-400 uppercase tracking-wider mb-6">One-time payment</div>
          <p className="text-gray-400 text-sm leading-relaxed mb-8">{KODEMAIL_TAGLINE}</p>
          <AddToCartButton
            serviceType="premium_app"
            serviceName="KodeMail"
            amountCents={KODEMAIL_PRICE_CENTS}
            description={KODEMAIL_TAGLINE}
            details={{ slug: "kodemail", billing_type: "one_time" }}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold h-12"
          >
            Connect your domain. Create your address. Open your inbox.
            <ArrowRight className="ml-2 w-4 h-4" />
          </AddToCartButton>
        </div>
      </div>
    </section>
  );
}