import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Library, ArrowLeft, CheckCircle2, ShoppingCart, Sparkles, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import { getPromptPackageBySlug, promptPackages } from "@/lib/promptPackages";
import { useCart } from "@/components/useCart";
import { kodeSocialStudioDetails } from "@/lib/promptPackageDetails/kodeSocialStudio";
import { kodeEmailEngineDetails } from "@/lib/promptPackageDetails/kodeEmailEngine";
import { kodeSmsEngineDetails } from "@/lib/promptPackageDetails/kodeSmsEngine";
import { kodeBlogEngineDetails } from "@/lib/promptPackageDetails/kodeBlogEngine";
import { kodeMarketingEngineProDetails } from "@/lib/promptPackageDetails/kodeMarketingEnginePro";

const defaultFaqItems = [
  { q: "How do I get the prompts after purchase?", a: "You'll receive instant access via email and through your dashboard once checkout completes." },
  { q: "What's included in done-for-you setup?", a: "I'll install the system into your Base44 app for you — entities, pages, prompts, and integrations wired up and ready to use." },
  { q: "Can I share prompts with my team?", a: "Single-builder packages are for personal use. For team usage rights, reach out via Hire Me." },
  { q: "Do prompts work with any AI?", a: "Yes — they're platform-agnostic and work with ChatGPT, Claude, Gemini, Cursor, and any AI coding assistant." },
  { q: "Lifetime updates — really?", a: "Yes. When a prompt is improved, you get the updated version automatically." },
];

// Map slug → detail content. Add new entries here as you flesh out other packages.
const detailedContentBySlug = {
  "kode-marketing-engine-pro": kodeMarketingEngineProDetails,
  "kode-social-studio": kodeSocialStudioDetails,
  "kode-email-engine": kodeEmailEngineDetails,
  "kode-sms-engine": kodeSmsEngineDetails,
  "kode-blog-engine": kodeBlogEngineDetails,
};

export default function PromptPackageDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const pkg = getPromptPackageBySlug(slug);
  const detailed = detailedContentBySlug[slug] || null;

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!pkg) {
    return (
      <div className="min-h-screen bg-white text-slate-900 dark:bg-[#0a0e17] dark:text-white flex items-center justify-center px-6">
        <div className="max-w-md text-center">
          <Library className="w-12 h-12 text-slate-400 dark:text-gray-600 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Package not found</h1>
          <p className="text-slate-700 dark:text-gray-400 mb-6">The prompt package you're looking for doesn't exist.</p>
          <Link to="/services/prompt-packages">
            <Button className="bg-red-600 hover:bg-red-500 text-white">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Prompt Packages
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = (mode) => {
    const isSetup = mode === "setup";
    const onSale = !!pkg.salePercent;
    const diyPrice = onSale ? pkg.salePrice : pkg.price;
    const setupPrice = onSale ? pkg.saleSetupTotal : pkg.setup_total;
    const amountCents = Math.round((isSetup ? setupPrice : diyPrice) * 100);
    const label = isSetup ? `${pkg.name} (Done-For-You Setup)` : pkg.name;
    const description = isSetup
      ? `${pkg.short_description} Includes done-for-you setup in your Base44 app.`
      : pkg.short_description;

    addToCart({
      serviceType: "Prompt Package",
      service_name: `Prompt Package — ${label}`,
      amount_cents: amountCents,
      description,
      details: { package: pkg.name, slug: pkg.slug, mode: isSetup ? "setup" : "diy" },
    });
    navigate("/cart");
  };

  const faqItems = detailed?.faq || defaultFaqItems;

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#0a0e17] dark:text-white">
      <SEO
        pageName="PromptPackageDetail"
        title={`${pkg.name} — Prompt Package`}
        description={pkg.short_description}
      />

      {/* Hero */}
      <section className="relative pt-16 pb-10 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-orange-500/10 rounded-full blur-[150px]" />
        <div className="container mx-auto px-6 relative max-w-6xl">
          <Link
            to="/services/prompt-packages"
            className="inline-flex items-center gap-2 text-sm text-slate-700 hover:text-slate-900 dark:text-gray-400 dark:hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> All Prompt Packages
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="inline-flex items-center gap-2 bg-slate-100 border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-full px-3 py-1.5 mb-5">
                <Library className="w-3.5 h-3.5 text-slate-700 dark:text-gray-300" />
                <span className="text-xs text-slate-700 dark:text-gray-300">
                  {detailed?.hero?.overline || "Kode Marketing Engine"}
                </span>
                {pkg.badge && (
                  <span className="bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                    {pkg.badge}
                  </span>
                )}
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 leading-tight">
                {detailed?.hero?.headline || pkg.name}
              </h1>
              <p className="text-lg text-slate-700 dark:text-gray-300 mb-6">
                {detailed?.hero?.subheadline || pkg.tagline}
              </p>
              {!detailed && (
                <p className="text-slate-700 dark:text-gray-400 leading-relaxed">{pkg.long_description}</p>
              )}
              {detailed?.hero?.bullets && (
                <div className="grid sm:grid-cols-2 gap-2 mt-6">
                  {detailed.hero.bullets.map((b, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-slate-700 dark:text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Buy Card */}
            <div className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-gray-800 rounded-2xl p-6 h-fit lg:sticky lg:top-24 shadow-sm dark:shadow-none">
              {/* DIY option */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-slate-700 dark:text-gray-400 uppercase tracking-wider">Prompt Package</p>
                  {pkg.salePercent && (
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-green-600 text-white px-2 py-0.5 rounded-full">
                      {pkg.salePercent}% Off
                    </span>
                  )}
                </div>
                <div className="flex items-baseline gap-2 mb-3 flex-wrap">
                  {pkg.salePercent ? (
                    <>
                      <span className="text-4xl font-bold text-slate-900 dark:text-white">{pkg.salePriceLabel}</span>
                      <span className="text-xl text-slate-500 dark:text-gray-500 line-through">{pkg.priceLabel}</span>
                    </>
                  ) : (
                    <span className="text-4xl font-bold text-slate-900 dark:text-white">{pkg.priceLabel}</span>
                  )}
                  <span className="text-slate-600 dark:text-gray-500 text-sm">one-time</span>
                </div>
                <Button
                  onClick={() => handleAddToCart("diy")}
                  className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-6 text-base rounded-lg shadow-lg shadow-red-500/25"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
                <p className="text-xs text-slate-600 dark:text-gray-500 text-center mt-2">
                  Instant access · Install yourself
                </p>
                <p className="text-[11px] text-slate-600 dark:text-gray-500 text-center mt-2 leading-relaxed">
                  Personal-use license. No reselling or repackaging.
                </p>
              </div>

              {/* Done-for-you option */}
              {pkg.setup_total_label && (
                <div className="pt-5 border-t border-slate-200 dark:border-gray-800">
                  <p className="text-xs font-semibold text-slate-700 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Done-For-You Setup <span className="text-slate-500 dark:text-gray-500 normal-case font-normal">(optional)</span>
                  </p>
                  <div className="flex items-baseline gap-2 mb-3 flex-wrap">
                    {pkg.salePercent ? (
                      <>
                        <span className="text-3xl font-bold text-slate-900 dark:text-white">{pkg.saleSetupTotalLabel}</span>
                        <span className="text-lg text-slate-500 dark:text-gray-500 line-through">{pkg.setup_total_label}</span>
                      </>
                    ) : (
                      <span className="text-3xl font-bold text-slate-900 dark:text-white">{pkg.setup_total_label}</span>
                    )}
                    <span className="text-slate-600 dark:text-gray-500 text-sm">total</span>
                  </div>
                  <Button
                    onClick={() => handleAddToCart("setup")}
                    className="w-full bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white dark:border-white/20 font-bold py-6 text-base rounded-lg"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add Setup to Cart
                  </Button>
                  <p className="text-xs text-slate-600 dark:text-gray-500 text-center mt-2">
                    Includes prompt package + I install it for you
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Hero image */}
          {detailed?.hero?.image && (
            <div className="mt-12 rounded-2xl overflow-hidden border border-slate-200 dark:border-gray-800 bg-slate-100 dark:bg-[#0d1117]">
              <img
                src={detailed.hero.image}
                alt={`${pkg.name} preview`}
                className="w-full h-auto block"
                loading="lazy"
              />
            </div>
          )}
        </div>
      </section>

      {/* Stats */}
      {detailed?.stats && (
        <section className="py-10 border-y border-slate-200 dark:border-gray-800/50 bg-slate-50 dark:bg-[#0d1117]">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {detailed.stats.map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-1">{s.value}</div>
                  <div className="text-xs text-slate-700 dark:text-gray-400 uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Spotlight feature blocks */}
      {detailed?.spotlights && (
        <section className="py-16 bg-white dark:bg-transparent">
          <div className="container mx-auto px-6 max-w-6xl space-y-16">
            {detailed.spotlights.map((spot, i) => (
              <div
                key={i}
                className={`grid lg:grid-cols-2 gap-10 items-center ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div>
                  <p className="text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-wider mb-3">
                    {spot.eyebrow}
                  </p>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 leading-tight">
                    {spot.title}
                  </h2>
                  <p className="text-slate-700 dark:text-gray-300 leading-relaxed mb-6">{spot.copy}</p>
                  <ul className="space-y-2">
                    {spot.points.map((p, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-slate-700 dark:text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-gray-800 bg-slate-100 dark:bg-[#0d1117]">
                  <img
                    src={spot.image}
                    alt={spot.title}
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Full prompt list */}
      {detailed?.prompts && (
        <section className="py-16 bg-slate-50 dark:bg-[#0d1117]">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-full px-4 py-1.5 mb-4">
                <Sparkles className="w-3.5 h-3.5 text-red-700 dark:text-red-400" />
                <span className="text-xs text-red-700 dark:text-red-300 font-semibold">All 22 Prompts Included</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3">
                Every prompt you unlock
              </h2>
              <p className="text-slate-700 dark:text-gray-400 max-w-2xl mx-auto">
                Run them in order. Each one builds the next layer of your social media marketing system safely on top of your app.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {detailed.prompts.map((p) => (
                <div
                  key={p.num}
                  className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-gray-800 rounded-xl p-5 flex gap-4 hover:border-slate-300 dark:hover:border-gray-700 transition-colors shadow-sm dark:shadow-none"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                    <span className="text-red-700 dark:text-red-400 font-bold text-sm">{String(p.num).padStart(2, "0")}</span>
                  </div>
                  <div>
                    <h3 className="text-slate-900 dark:text-white font-semibold mb-1">{p.title}</h3>
                    <p className="text-slate-700 dark:text-gray-400 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* What's Included (fallback for non-detailed packages) */}
      {!detailed && (
        <section className="py-12 bg-slate-50 dark:bg-[#0d1117]">
          <div className="container mx-auto px-6 max-w-5xl">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">What's Included</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {pkg.features.map((feat, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 bg-white dark:bg-[#161b22] border border-slate-200 dark:border-gray-800 rounded-lg px-5 py-4 shadow-sm dark:shadow-none"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-gray-300 text-sm">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Best For */}
      <section className="py-16 bg-white dark:bg-transparent">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-3">Best For</h2>
          <p className="text-slate-700 dark:text-gray-400 text-center max-w-2xl mx-auto mb-10">
            Built for builders who need a real social media system — not another half-baked tool.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {(detailed?.bestFor || pkg.best_for).map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-white dark:bg-[#161b22] border border-slate-200 dark:border-gray-800 rounded-lg px-5 py-4 shadow-sm dark:shadow-none"
              >
                <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700 dark:text-gray-300 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* License / Copyright Notice */}
      <section className="py-12 bg-white dark:bg-transparent">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-yellow-50 dark:bg-[#161b22] border border-yellow-500/40 dark:border-yellow-500/30 rounded-2xl p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
                <ShieldAlert className="w-5 h-5 text-yellow-700 dark:text-yellow-400" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">License &amp; Copyright</h2>
                <p className="text-slate-700 dark:text-gray-300 text-sm leading-relaxed mb-3">
                  All prompts in this package are <span className="text-slate-900 dark:text-white font-semibold">© KodeBase</span>. Your purchase grants you a personal, non-transferable license to use these prompts inside your own apps and projects.
                </p>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-gray-300">
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-700 dark:text-yellow-400 mt-1">•</span>
                    <span><span className="text-slate-900 dark:text-white font-semibold">No reselling.</span> You may not resell, sublicense, or distribute the prompts in any form.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-700 dark:text-yellow-400 mt-1">•</span>
                    <span><span className="text-slate-900 dark:text-white font-semibold">No repackaging.</span> You may not repackage, rebrand, or include these prompts in another product, course, template, or prompt pack.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-700 dark:text-yellow-400 mt-1">•</span>
                    <span><span className="text-slate-900 dark:text-white font-semibold">No public sharing.</span> The PDF and prompt contents are for the purchaser only — please don't post them publicly or share copies with others.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-700 dark:text-yellow-400 mt-1">•</span>
                    <span><span className="text-slate-900 dark:text-white font-semibold">You can build with them.</span> Use them freely inside your own apps, client projects, and businesses — that's exactly what they're for.</span>
                  </li>
                </ul>
                <p className="text-slate-600 dark:text-gray-500 text-xs mt-4">
                  Need team or agency licensing? <Link to="/services/hire-me" className="text-red-700 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 underline">Contact me</Link> and we'll work it out.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceFAQ items={faqItems} />

      {/* Bottom CTA */}
      <section className="py-16 bg-slate-50 dark:bg-[#0d1117] border-t border-slate-200 dark:border-gray-800/50">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Ready to ship a real social media system?
          </h2>
          <p className="text-slate-700 dark:text-gray-400 mb-8">
            Buy {pkg.name} once, install it into your app, and start generating, approving, scheduling, and publishing in days — not months.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              onClick={() => handleAddToCart("diy")}
              className="bg-red-600 hover:bg-red-500 text-white font-bold py-6 px-8 text-base rounded-lg shadow-lg shadow-red-500/25"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Get {pkg.name} — {pkg.salePercent ? pkg.salePriceLabel : pkg.priceLabel}
            </Button>
            {pkg.setup_total_label && (
              <Button
                onClick={() => handleAddToCart("setup")}
                className="bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white dark:border-white/20 font-bold py-6 px-8 text-base rounded-lg"
              >
                Done-For-You — {pkg.salePercent ? pkg.saleSetupTotalLabel : pkg.setup_total_label}
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Other Packages */}
      <section className="py-12 bg-white dark:bg-transparent">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Other Packages</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {promptPackages
              .filter((p) => p.slug !== pkg.slug)
              .map((other) => (
                <Link
                  key={other.slug}
                  to={`/services/prompt-packages/${other.slug}`}
                  className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-gray-800 hover:border-slate-300 dark:hover:border-gray-700 rounded-xl p-5 transition-colors shadow-sm dark:shadow-none"
                >
                  <h3 className="text-slate-900 dark:text-white font-semibold mb-1">{other.name}</h3>
                  <p className="text-slate-700 dark:text-gray-400 text-xs mb-3">{other.tagline}</p>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    {other.salePercent ? (
                      <>
                        <p className="text-slate-900 dark:text-white font-bold">{other.salePriceLabel}</p>
                        <p className="text-slate-500 dark:text-gray-500 text-xs line-through">{other.priceLabel}</p>
                      </>
                    ) : (
                      <p className="text-slate-900 dark:text-white font-bold">{other.priceLabel}</p>
                    )}
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}