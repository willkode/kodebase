import React from "react";
import SEO from "@/components/SEO";
import KMHero from "@/components/kodemail/KMHero";
import KMFeatures from "@/components/kodemail/KMFeatures";
import KMSetup from "@/components/kodemail/KMSetup";
import KMPricing from "@/components/kodemail/KMPricing";

export default function KodeMail() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO
        pageName="KodeMail"
        title="KodeMail — Business Email on Your Own Domain"
        description="Create and manage professional email addresses on your own domain with a clean, modern inbox. Connect Cloudflare, pick your address, and start sending — no DNS headaches."
        url="https://kodebase.us/kodemail"
      />
      <KMHero />
      <KMFeatures />
      <KMSetup />
      <KMPricing />
    </div>
  );
}