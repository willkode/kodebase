import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import ServiceFAQ from "@/components/services/ServiceFAQ";

import PMHero from "@/components/pro-membership/PMHero";
import PMValueProps from "@/components/pro-membership/PMValueProps";
import PMComparison from "@/components/pro-membership/PMComparison";
import PMTrust from "@/components/pro-membership/PMTrust";
import PMFinalCTA from "@/components/pro-membership/PMFinalCTA";
import PMClaimPro from "@/components/pro-membership/PMClaimPro";

const FAQ_ITEMS = [
  {
    q: "How does the credit cap work on Free?",
    a: "Free accounts get 50 credits per month, refilled automatically. Different tools cost different amounts — full pricing is in your dashboard. Pro removes the cap entirely.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Cancel from your Square account at any time. You keep Pro access through the end of your current billing cycle, then drop back to Free with 50 credits/month.",
  },
  {
    q: "Do you offer refunds?",
    a: "We don't offer refunds for partial months, but you can cancel at any time and won't be charged again. Reach out if something went wrong and we'll make it right.",
  },
  {
    q: "What if I paid with a different email?",
    a: "No problem. Sign into your KodeBase account, scroll down on this page, and use the Claim Pro form. Enter the email you used at Square checkout and we'll link your subscription to your KodeBase account.",
  },
  {
    q: "Which tools are included?",
    a: "All of them: MVP Mapper, Code Review, Prompt Engine, Prompt Analyzer, KodeAudit, the API library, and any new tools we ship. Pro members also get early access.",
  },
  {
    q: "Is my payment secure?",
    a: "Yes. Checkout is processed by Square — KodeBase never sees or stores your card details.",
  },
];

export default function ProMembership() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const location = useLocation();

  const { data: user } = useQuery({
    queryKey: ["user"],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  useEffect(() => {
    if (user?.email) setEmail(user.email);
  }, [user?.email]);

  const upgradeSuccess = new URLSearchParams(location.search).get("upgrade") === "success";

  const handleSubscribe = async () => {
    setError("");
    const trimmed = (email || "").trim().toLowerCase();
    if (!user && (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed))) {
      setError("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    try {
      const res = await base44.functions.invoke("createProSubscriptionPublic", { email: trimmed });
      const url = res?.data?.url;
      if (!url) {
        setError(res?.data?.error || "Could not start checkout. Please try again.");
        setLoading(false);
        return;
      }
      window.location.href = url;
    } catch (e) {
      setError(e?.message || "Could not start checkout. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <Helmet>
        <title>Pro Membership — KodeBase</title>
        <meta
          name="description"
          content="Unlock unlimited access to every KodeBase tool for $15/month. MVP Mapper, Code Review, Prompt Engine, KodeAudit, and more. Cancel anytime."
        />
      </Helmet>

      <PMHero
        user={user}
        email={email}
        setEmail={setEmail}
        loading={loading}
        error={error}
        onSubscribe={handleSubscribe}
        upgradeSuccess={upgradeSuccess}
      />

      <PMTrust />

      <PMValueProps />

      <PMComparison />

      <ServiceFAQ items={FAQ_ITEMS} />

      <PMFinalCTA onSubscribe={handleSubscribe} loading={loading} />

      <PMClaimPro user={user} />
    </div>
  );
}