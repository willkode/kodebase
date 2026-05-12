import React from "react";
import { Link } from "react-router-dom";
import { Bug, Shield, CheckCircle2, Clock, Tag, ArrowRight, Sparkles, ShoppingCart, FileSearch, Wrench, Lock, Award, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import NoIndex from "@/components/seo/NoIndex";
import BuyNowModal from "@/components/services/BuyNowModal";
import { trackEvent } from "@/components/GoogleAnalytics";
import SpecialsCountdown from "@/components/specials/SpecialsCountdown";
import SalesConciergeLauncher from "@/components/agents/launchers/SalesConciergeLauncher";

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
function OfferCard({
  icon: Icon,
  accent,
  eyebrow,
  title,
  subtitle,
  coverage,
  onBuy,
  learnHref,
  salePrice = SALE_PRICE,
  originalPrice = ORIGINAL_PRICE,
  ribbonLabel,
  featured = false,
  ctaLabel,
}) {
  const discountPct = Math.round(((originalPrice - salePrice) / originalPrice) * 100);

  return (
    <div className={`relative rounded-2xl border ${accent.border} bg-[#111827] overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${featured ? "lg:scale-[1.02] lg:shadow-2xl lg:shadow-emerald-500/10" : ""}`}>
      {/* Discount ribbon */}
      <div className="absolute top-4 right-4 z-10">
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full ${accent.ribbonBg} ${accent.ribbonText} text-xs font-bold uppercase tracking-wider shadow-lg`}>
          <Tag className="w-3.5 h-3.5" />
          {ribbonLabel || `${discountPct}% OFF`}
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
          <span className="text-4xl sm:text-5xl font-bold text-white">${salePrice.toFixed(2)}</span>
          <span className="text-lg text-gray-500 line-through mb-1">${originalPrice}</span>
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
            {ctaLabel || `Order Now — $${salePrice.toFixed(2)}`}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          {learnHref && (
            <Link to={learnHref} className="block text-center text-sm text-gray-400 hover:text-white transition-colors py-2">
              Learn more about this service →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Small reusable bits ──────────────────────────────────────────────────
function StepCard({ step, icon: Icon, title, desc }) {
  return (
    <div className="relative rounded-xl border border-gray-800 bg-[#111827] p-6 hover:border-gray-700 transition-colors">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-red-400" />
        </div>
        <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Step {step}</span>
      </div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
    </div>
  );
}

function TrustItem({ icon: Icon, title, desc }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-emerald-400" />
      </div>
      <div>
        <p className="text-sm font-bold text-white mb-1">{title}</p>
        <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

function FaqItem({ q, a }) {
  return (
    <div className="rounded-xl border border-gray-800 bg-[#111827] p-6 hover:border-gray-700 transition-colors">
      <div className="flex items-start gap-3 mb-2">
        <HelpCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
        <h3 className="text-base font-bold text-white">{q}</h3>
      </div>
      <p className="text-sm text-gray-400 leading-relaxed pl-8">{a}</p>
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
        price: SALE_PRICE,
        packageType: "audit-fix",
      },
      "security-audit": {
        title: "Security Audit + Fix — 50% Off Special",
        notes: "App URL and any specific security concerns (optional)",
        price: SALE_PRICE,
        packageType: "audit-fix",
      },
      "audit-bundle": {
        title: "ER + Security Audit Bundle — Best Value",
        notes: "App URL and any specific concerns (optional)",
        price: 125,
        packageType: "audit-fix-bundle",
      },
    }[service];

    setBuyNow({
      service,
      packageType: meta.packageType,
      title: meta.title,
      price: meta.price,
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

  const scrollToOffers = () => {
    document.getElementById("offers")?.scrollIntoView({ behavior: "smooth", block: "start" });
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

      {/* Sticky countdown bar */}
      <SpecialsCountdown variant="bar" />

      {/* Hero */}
      <section className="relative pt-14 pb-12 sm:pt-20 sm:pb-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-500/10 blur-[120px] rounded-full" />
        </div>

        <div className="container mx-auto px-6 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider mb-6">
              <Clock className="w-3.5 h-3.5" />
              Limited Time — 50% Off
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.05] tracking-tight mb-5">
              Fix your app for{" "}
              <span className="text-red-500">half the price</span>.
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-3 max-w-2xl mx-auto">
              Hand-picked specials on the audits builders ask for most — ER Service and Security Audit. Same expert work, same deliverables. Half the price.
            </p>
            <p className="text-sm text-gray-500 mb-8">
              Bug fixes, security hardening, and code cleanup — delivered, not just diagnosed.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                onClick={scrollToOffers}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-base font-bold"
              >
                See the specials
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Link
                to="/services"
                className="text-sm text-gray-400 hover:text-white transition-colors px-4 py-3"
              >
                Browse all services →
              </Link>
            </div>

            {/* Hero trust line */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-500">
              <span className="inline-flex items-center gap-1.5"><Lock className="w-3.5 h-3.5" /> Secure checkout via Square</span>
              <span className="hidden sm:inline text-gray-700">•</span>
              <span className="inline-flex items-center gap-1.5"><Award className="w-3.5 h-3.5" /> Base44 Expert & OG Partner</span>
              <span className="hidden sm:inline text-gray-700">•</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" /> Fixes implemented for you</span>
            </div>
          </div>
        </div>
      </section>

      {/* Offer Cards */}
      <section id="offers" className="pb-16 sm:pb-24 scroll-mt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
            <p className="text-xs font-bold uppercase tracking-wider text-red-400 mb-3">Pick your special</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
              Three offers. One discount window.
            </h2>
            <p className="text-base text-gray-400 leading-relaxed">
              Choose the audit that fits your app — or grab the bundle and save the most.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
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

            <OfferCard
              icon={Sparkles}
              accent={{
                border: "border-emerald-500/40",
                iconBg: "bg-emerald-500/15",
                iconText: "text-emerald-400",
                ribbonBg: "bg-emerald-500",
                ribbonText: "text-white",
                btnBg: "bg-emerald-600",
                btnHover: "hover:bg-emerald-700",
              }}
              eyebrow="Best Value"
              title="Order Both — ER + Security"
              subtitle="Get both audits done together. Full ER review plus a complete security audit — with every fix implemented in your app."
              coverage={[
                "Everything in ER Service Audit + Fix",
                "Everything in Security Audit + Fix",
                "Both audits done together for maximum coverage",
                "Single combined report — bugs + security",
                "All fixes implemented directly in your app",
                "Priority scheduling",
              ]}
              salePrice={125}
              originalPrice={250}
              ribbonLabel="SAVE $125"
              featured
              ctaLabel="Order Both — $125.00"
              onBuy={() => openBuy("audit-bundle")}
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

      {/* How it works */}
      <section className="py-16 sm:py-20 border-t border-gray-800/60">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
            <p className="text-xs font-bold uppercase tracking-wider text-red-400 mb-3">How it works</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
              From order to fixed — in three steps.
            </h2>
            <p className="text-base text-gray-400 leading-relaxed">
              No guesswork. No back-and-forth. You'll know exactly what's broken, and I fix it for you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            <StepCard
              step="1"
              icon={ShoppingCart}
              title="Pick your special & checkout"
              desc="Secure one-time payment via Square. Add your app URL and any concerns at checkout."
            />
            <StepCard
              step="2"
              icon={FileSearch}
              title="I audit your full app"
              desc="A deep walkthrough across UI, logic, security, performance, and code quality. You get a written report grouped by priority."
            />
            <StepCard
              step="3"
              icon={Wrench}
              title="Fixes implemented for you"
              desc="I don't just hand you a report — I implement every fix directly in your app. You ship a cleaner, safer product."
            />
          </div>
        </div>
      </section>

      {/* Why trust this */}
      <section className="py-16 sm:py-20 border-t border-gray-800/60 bg-[#0c111b]">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">Why builders trust this</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
              Real expertise. Real results.
            </h2>
            <p className="text-base text-gray-400 leading-relaxed">
              You're not buying a checklist — you're buying done work from a 30-year developer.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-10 gap-y-6 max-w-4xl mx-auto">
            <TrustItem
              icon={Award}
              title="30-year senior developer"
              desc="Will Kode is a Base44 Expert, OG Partner, and Founding Ambassador. He audits and ships apps daily."
            />
            <TrustItem
              icon={Wrench}
              title="Fixes done, not just listed"
              desc="Every issue we find gets implemented directly in your app — not just documented in a PDF."
            />
            <TrustItem
              icon={Lock}
              title="Secure checkout via Square"
              desc="Card details are never seen or stored by KodeBase. Payment is processed by Square."
            />
            <TrustItem
              icon={CheckCircle2}
              title="Priority-grouped reports"
              desc="You get a clear, written report grouped by severity — plus copy-paste fix prompts for everything."
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 border-t border-gray-800/60">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-red-400 mb-3">Quick answers</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
              Common questions
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            <FaqItem
              q="How long until I get my report and fixes?"
              a="Most audits are completed within 3–5 business days from your order. Bundle orders get priority scheduling. I'll confirm a timeline by email after checkout."
            />
            <FaqItem
              q="What if my app is really clean?"
              a="Great — you'll still get a written report confirming what's solid, plus optimization suggestions. The audit covers far more than just bug-hunting."
            />
            <FaqItem
              q="What do you need from me?"
              a="Your app URL and admin access (read-only is fine for the audit; edit access is needed for the fix phase). Add anything specific at checkout."
            />
            <FaqItem
              q="Is this offer really 50% off?"
              a="Yes — normal pricing is $125 per audit. This special drops both to $62.50, and the bundle to $125 instead of $250. Ends May 15, 2026 at 11:59 PM CST."
            />
          </div>
        </div>
      </section>

      {/* Final CTA with countdown block */}
      <section className="py-16 sm:py-24 border-t border-gray-800/60 bg-gradient-to-b from-[#0a0e17] to-[#0c111b]">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <SpecialsCountdown variant="block" />

            <h2 className="mt-8 text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight">
              When the timer ends,{" "}
              <span className="text-red-500">prices go back to full</span>.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto">
              Lock in the discount now. Same expert work — at half the price.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                onClick={scrollToOffers}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-base font-bold"
              >
                Claim your special
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Link
                to="/contact"
                className="text-sm text-gray-400 hover:text-white transition-colors px-4 py-3"
              >
                Have a question? Reach out →
              </Link>
            </div>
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
      <SalesConciergeLauncher />
    </div>
  );
}