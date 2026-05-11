import React from "react";
import { Link } from "react-router-dom";
import { Bug, Shield, CheckCircle2, Clock, Tag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import NoIndex from "@/components/seo/NoIndex";
import BuyNowModal from "@/components/services/BuyNowModal";
import { trackEvent } from "@/components/GoogleAnalytics";

// ─── Offer config ──────────────────────────────────────────────────────────
const ORIGINAL_PRICE = 125;
const SALE_PRICE = 62.5;
const DISCOUNT_PCT = 50;

const ER_COVERAGE = [
  "Complete app walkthrough & review",
  "Every bug and issue identified",
  "Broken flows, buttons, forms, navigation",
  "UI & layout / responsiveness issues",
  "Logic errors & workflow gaps",
  "Prompt problems producing bad output",
  "Poor app structure & messy code",
  "Permissions / RLS issues",
  "Performance concerns (slow loads, heavy queries)",
  "Code quality scan & codebase cleanup",
  "Error logging & silent failure tracing",
  "Mobile + desktop UI review",
  "Written report grouped by priority",
  "Copy-paste fix prompts for every issue",
  "Fixes implemented directly in your app",
];

const SECURITY_COVERAGE = [
  "Role enforcement (admin, user, custom roles)",
  "Entity access rules & RLS audit",
  "Public data exposure check",
  "Privilege escalation paths",
  "Unsafe create / update / delete operations",
  "Weak ownership rules across tenants",
  "Admin function exposure to regular users",
  "Insecure backend functions (missing auth)",
  "Auth checks across pages & routes",
  "Sensitive data leakage review",
  "Written security report grouped by severity",
  "Copy-paste fix prompts for every finding",
  "Fixes implemented directly in your app",
];

// ─── Offer Card ────────────────────────────────────────────────────────────
function OfferCard({ icon: Icon, accent, eyebrow, title, subtitle, coverage, onBuy, learnHref }) {
  return (
    <div className={`relative rounded-2xl border ${accent.border} bg-[#111827] overflow-hidden`}>
      {/* Discount ribbon */}
      <div className="absolute top-4 right-4 z-10">
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full ${accent.ribbonBg} ${accent.ribbonText} text-xs font-bold uppercase tracking-wider shadow-lg`}>
          <Tag className="w-3.5 h-3.5" />
          {DISCOUNT_PCT}% OFF
        </div>
      </div>

      {/* Header */}
      <div className="p-8 pb-6 border-b border-gray-800/80">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-12 h-12 rounded-xl ${accent.iconBg} flex items-center justify-center`}>
            <Icon className={`w-6 h-6 ${accent.iconText}`} />
          </div>
          <div>
            <p className={`text-xs font-bold uppercase tracking-wider ${accent.iconText}`}>{eyebrow}</p>
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-tight">{title}</h2>
          </div>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed">{subtitle}</p>

        {/* Price */}
        <div className="mt-6 flex items-end gap-3">
          <span className="text-4xl sm:text-5xl font-bold text-white">${SALE_PRICE.toFixed(2)}</span>
          <span className="text-lg text-gray-500 line-through mb-1">${ORIGINAL_PRICE}</span>
          <span className={`mb-1.5 text-xs font-bold ${accent.iconText}`}>USD</span>
        </div>
        <p className="text-xs text-gray-500 mt-1">One-time payment • Limited time offer</p>
      </div>

      {/* Coverage */}
      <div className="p-8 pt-6">
        <p className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-4">What's Covered</p>
        <ul className="space-y-2.5 mb-6">
          {coverage.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-gray-300">
              <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${accent.iconText}`} />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* CTAs */}
        <div className="space-y-2.5">
          <Button
            onClick={onBuy}
            className={`w-full ${accent.btnBg} ${accent.btnHover} text-white py-6 text-base font-bold`}
          >
            Order Now — ${SALE_PRICE.toFixed(2)}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Link to={learnHref} className="block text-center text-sm text-gray-400 hover:text-white transition-colors py-2">
            Learn more about this service →
          </Link>
        </div>
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────
export default function Specials() {
  const [buyNow, setBuyNow] = React.useState(null);

  React.useEffect(() => {
    try {
      trackEvent("view_promotion", {
        promotion_id: "monthly-specials-50-off",
        promotion_name: "Monthly Specials — 50% Off ER & Security Audit + Fix",
      });
    } catch (_e) { /* non-blocking */ }
  }, []);

  const openBuy = (service) => {
    const meta = {
      "er-service": {
        title: "ER Service Audit + Fix — 50% Off Special",
        notes: "App URL and known issues (optional)",
      },
      "security-audit": {
        title: "Security Audit + Fix — 50% Off Special",
        notes: "App URL and any specific security concerns (optional)",
      },
    }[service];

    setBuyNow({
      service,
      packageType: "audit-fix",
      title: meta.title,
      price: SALE_PRICE,
      notesLabel: meta.notes,
    });

    try {
      trackEvent("select_promotion", {
        promotion_id: "monthly-specials-50-off",
        promotion_name: meta.title,
        item_id: service,
      });
    } catch (_e) { /* non-blocking */ }
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO
        pageName="Specials"
        title="KodeBase Specials — Limited Time Service Deals"
        description="Hand-picked monthly deals on KodeBase services. This month: 50% off ER Service Audit + Fix and Security Audit + Fix."
        noindex={true}
      />
      <NoIndex />

      {/* Hero */}
      <section className="relative pt-16 pb-12 sm:pt-24 sm:pb-16 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-500/10 blur-[120px] rounded-full" />
        </div>

        <div className="container mx-auto px-6 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider mb-6">
              <Clock className="w-3.5 h-3.5" />
              This Month Only
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.1] mb-5">
              Monthly <span className="text-red-500">Specials</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-400 leading-relaxed mb-3">
              50% off ER Service Audit + Fix <span className="text-gray-600">and</span> Security Audit + Fix.
            </p>
            <p className="text-base text-gray-500">
              Same expert work. Same deliverables. Half the price — for a limited time.
            </p>
          </div>
        </div>
      </section>

      {/* Offer Cards */}
      <section className="pb-16 sm:pb-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
            <OfferCard
              icon={Bug}
              accent={{
                border: "border-red-500/30",
                iconBg: "bg-red-500/15",
                iconText: "text-red-400",
                ribbonBg: "bg-red-500",
                ribbonText: "text-white",
                btnBg: "bg-red-600",
                btnHover: "hover:bg-red-700",
              }}
              eyebrow="ER Service"
              title="ER Service Audit + Fix"
              subtitle="Full app audit with a detailed written report — plus I implement every fix directly in your app."
              coverage={ER_COVERAGE}
              onBuy={() => openBuy("er-service")}
              learnHref="/services/er-service"
            />

            <OfferCard
              icon={Shield}
              accent={{
                border: "border-orange-500/30",
                iconBg: "bg-orange-500/15",
                iconText: "text-orange-400",
                ribbonBg: "bg-orange-500",
                ribbonText: "text-white",
                btnBg: "bg-orange-600",
                btnHover: "hover:bg-orange-700",
              }}
              eyebrow="Security Audit"
              title="Security Audit + Fix"
              subtitle="Security-focused review of auth, RLS, role enforcement, data exposure, and backend functions — fixes included."
              coverage={SECURITY_COVERAGE}
              onBuy={() => openBuy("security-audit")}
              learnHref="/services/security-audit"
            />
          </div>

          {/* Trust line */}
          <div className="max-w-3xl mx-auto text-center mt-12">
            <p className="text-sm text-gray-500">
              Delivered by Will Kode — 30-year developer, Base44 Expert, OG Partner, and Founding Ambassador.
            </p>
          </div>
        </div>
      </section>

      <BuyNowModal
        open={!!buyNow}
        onClose={() => setBuyNow(null)}
        service={buyNow?.service}
        packageType={buyNow?.packageType}
        title={buyNow?.title}
        price={buyNow?.price}
        notesLabel={buyNow?.notesLabel}
      />
    </div>
  );
}