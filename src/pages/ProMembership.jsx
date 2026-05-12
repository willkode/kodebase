import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import { trackEvent } from "@/components/GoogleAnalytics";
import SEO from "@/components/SEO";
import ProductSchema from "@/components/seo/ProductSchema";
import FAQSchema from "@/components/seo/FAQSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { ROUTE_SEO } from "@/components/seo/seoConfig";

import PMHero from "@/components/pro-membership/PMHero";
import PMValueProps from "@/components/pro-membership/PMValueProps";
import PMComparison from "@/components/pro-membership/PMComparison";
import PMTrust from "@/components/pro-membership/PMTrust";
import PMFinalCTA from "@/components/pro-membership/PMFinalCTA";
import PMClaimPro from "@/components/pro-membership/PMClaimPro";
import PMLaunchSpecial from "@/components/pro-membership/PMLaunchSpecial";
import SalesConciergeLauncher from "@/components/agents/launchers/SalesConciergeLauncher";

const FAQ_ITEMS = [
  {
    q: "What does Pro actually unlock?",
    a: "Unlimited use of every KodeBase tool — MVP Mapper, Prompt Studio, Code Review, Prompt Analyzer, Prompt Engine, KodeAudit, Sentinel, and the API Library. No per-tool limits, no monthly credit caps, no surprise paywalls.",
  },
  {
    q: "Will this actually save me credits?",
    a: "Yes — that's the whole point. Pro members use MVP Mapper to plan before building, Prompt Studio to write prompts that work the first time, and KodeAudit to catch issues before they break production. Less rebuilding equals fewer wasted credits.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Cancel from your Square account in one click. You keep full Pro access through the end of your current billing cycle — no fees, no friction.",
  },
  {
    q: "Do you offer refunds?",
    a: "We don't refund partial months, but you can cancel anytime and you won't be billed again. If something goes wrong on our end, reach out — we'll make it right.",
  },
  {
    q: "I paid with a different email than my KodeBase account. What now?",
    a: "Easy fix. Sign into KodeBase, scroll down on this page, and use the Claim Pro form. Drop in the email you used at Square checkout and we'll link your subscription automatically.",
  },
  {
    q: "Do new tools get added to Pro?",
    a: "Yes. Every new tool we ship goes straight into Pro — at no extra cost, ever. If you're a member when it launches, it's yours.",
  },
  {
    q: "Is my payment secure?",
    a: "100%. Checkout runs on Square — KodeBase never sees, touches, or stores your card details.",
  },
];

export default function ProMembership() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingLifetime, setLoadingLifetime] = useState(false);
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

  // Fire GA4 conversion event when user lands back from Square with success flag
  useEffect(() => {
    if (upgradeSuccess) {
      trackEvent("pro_upgrade_success", {
        page: "pro_membership",
        is_logged_in: !!user,
        value: 15,
        currency: "USD",
      });
    }
  }, [upgradeSuccess, user]);

  const handleSubscribe = async (ctaLocation = "unknown") => {
    setError("");
    const trimmed = (email || "").trim().toLowerCase();

    trackEvent("cta_click", {
      cta_label: "Subscribe — $15/month",
      cta_location: ctaLocation,
      page: "pro_membership",
      is_logged_in: !!user,
    });

    if (!user && (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed))) {
      setError("Please enter a valid email address.");
      trackEvent("pro_checkout_error", {
        page: "pro_membership",
        reason: "invalid_email",
        cta_location: ctaLocation,
      });
      return;
    }
    setLoading(true);
    try {
      const res = await base44.functions.invoke("createProSubscriptionPublic", { email: trimmed });
      const url = res?.data?.url;
      if (!url) {
        const errMsg = res?.data?.error || "Could not start checkout. Please try again.";
        setError(errMsg);
        trackEvent("pro_checkout_error", {
          page: "pro_membership",
          reason: errMsg.slice(0, 100),
          cta_location: ctaLocation,
        });
        setLoading(false);
        return;
      }
      trackEvent("begin_checkout", {
        page: "pro_membership",
        cta_location: ctaLocation,
        is_logged_in: !!user,
        value: 15,
        currency: "USD",
        items: [{ item_id: "pro_membership", item_name: "KodeBase Pro Membership", price: 15, quantity: 1 }],
      });
      window.location.href = url;
    } catch (e) {
      const errMsg = e?.message || "Could not start checkout. Please try again.";
      setError(errMsg);
      trackEvent("pro_checkout_error", {
        page: "pro_membership",
        reason: errMsg.slice(0, 100),
        cta_location: ctaLocation,
      });
      setLoading(false);
    }
  };

  const handleLifetime = async (ctaLocation = "launch_special") => {
    setError("");
    const trimmed = (email || "").trim().toLowerCase();

    trackEvent("cta_click", {
      cta_label: "Get Lifetime — $25",
      cta_location: ctaLocation,
      page: "pro_membership",
      plan: "lifetime",
      is_logged_in: !!user,
    });

    if (!user && (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed))) {
      setError("Please enter a valid email address above before purchasing lifetime.");
      trackEvent("pro_checkout_error", {
        page: "pro_membership",
        plan: "lifetime",
        reason: "invalid_email",
        cta_location: ctaLocation,
      });
      return;
    }
    setLoadingLifetime(true);
    try {
      const res = await base44.functions.invoke("createProLifetimeCheckoutPublic", { email: trimmed });
      const url = res?.data?.url;
      if (!url) {
        const errMsg = res?.data?.error || "Could not start checkout. Please try again.";
        setError(errMsg);
        trackEvent("pro_checkout_error", {
          page: "pro_membership",
          plan: "lifetime",
          reason: errMsg.slice(0, 100),
          cta_location: ctaLocation,
        });
        setLoadingLifetime(false);
        return;
      }
      trackEvent("begin_checkout", {
        page: "pro_membership",
        cta_location: ctaLocation,
        plan: "lifetime",
        is_logged_in: !!user,
        value: 25,
        currency: "USD",
        items: [{ item_id: "pro_lifetime", item_name: "KodeBase Pro Lifetime Membership", price: 25, quantity: 1 }],
      });
      window.location.href = url;
    } catch (e) {
      const errMsg = e?.message || "Could not start checkout. Please try again.";
      setError(errMsg);
      trackEvent("pro_checkout_error", {
        page: "pro_membership",
        plan: "lifetime",
        reason: errMsg.slice(0, 100),
        cta_location: ctaLocation,
      });
      setLoadingLifetime(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO
        pageName="ProMembership"
        title={ROUTE_SEO.proMembership.title}
        description={ROUTE_SEO.proMembership.description}
        url="https://kodebase.us/pro-membership"
        type="product"
      />
      <ProductSchema
        name="KodeBase Pro Membership"
        description="Unlimited access to every KodeBase tool — MVP Mapper, Code Review, Prompt Studio, KodeAudit, Sentinel, and the API Library. New tools included automatically."
        url="/pro-membership"
        price="15"
      />
      <BreadcrumbSchema items={ROUTE_SEO.proMembership.breadcrumbs} />
      <FAQSchema items={FAQ_ITEMS} />

      <PMHero
        user={user}
        email={email}
        setEmail={setEmail}
        loading={loading}
        error={error}
        onSubscribe={() => handleSubscribe("hero")}
        upgradeSuccess={upgradeSuccess}
      />

      <PMLaunchSpecial
        onSubscribeMonthly={() => handleSubscribe("launch_special_monthly")}
        onSubscribeLifetime={() => handleLifetime("launch_special_lifetime")}
        loadingMonthly={loading}
        loadingLifetime={loadingLifetime}
      />

      <PMTrust />

      <PMValueProps />

      <PMComparison />

      <ServiceFAQ items={FAQ_ITEMS} />

      <PMFinalCTA onSubscribe={() => handleSubscribe("final_cta")} loading={loading} />

      <PMClaimPro user={user} />

      <SalesConciergeLauncher />
    </div>
  );
}