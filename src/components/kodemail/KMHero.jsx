import React from "react";
import { Mail, ArrowRight } from "lucide-react";
import AddToCartButton from "@/components/services/AddToCartButton";
import { KODEMAIL_PRICE_CENTS, KODEMAIL_TAGLINE } from "@/lib/kodemail";

export default function KMHero() {
  return (
    <section className="relative pt-16 pb-12 overflow-hidden border-b border-gray-800/50">
      <div className="absolute top-10 left-10 w-72 h-72 bg-red-600/15 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-orange-500/10 rounded-full blur-[150px]" />
      <div className="container mx-auto px-6 relative">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-6">
            <Mail className="w-4 h-4 text-red-400" />
            <span className="text-sm text-gray-300">KodeMail</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Your Business Email. Your Domain.{" "}
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              One Simple Inbox.
            </span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-4">{KODEMAIL_TAGLINE}</p>
          <p className="text-gray-400 leading-relaxed mb-8">
            Connect your Cloudflare account, select your domain, and choose the address you want —
            like <span className="text-gray-200">hello@yourbusiness.com</span> or{" "}
            <span className="text-gray-200">support@yourbusiness.com</span>. KodeMail securely
            configures the email settings and connects your address to a clean, modern inbox where
            you can send, receive, organize, and respond.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <AddToCartButton
              serviceType="premium_app"
              serviceName="KodeMail"
              amountCents={KODEMAIL_PRICE_CENTS}
              description={KODEMAIL_TAGLINE}
              details={{ slug: "kodemail", billing_type: "one_time" }}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold h-12 px-7"
            >
              Get KodeMail — $25
              <ArrowRight className="ml-2 w-4 h-4" />
            </AddToCartButton>
            <div className="text-sm text-gray-400">
              <span className="line-through text-gray-500">$35</span>{" "}
              <span className="text-gray-200 font-semibold">$25</span> one-time · launch price
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}