import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Library, ArrowLeft, CheckCircle2, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import { getPromptPackageBySlug, promptPackages } from "@/lib/promptPackages";
import { useCart } from "@/components/useCart";

const faqItems = [
  { q: "How do I get the prompts after purchase?", a: "You'll receive instant access via email and through your dashboard once checkout completes." },
  { q: "Can I share prompts with my team?", a: "Single-builder packages are for personal use. Enterprise Stack includes team usage rights." },
  { q: "Do prompts work with any AI?", a: "Yes — they're platform-agnostic and work with ChatGPT, Claude, Gemini, Cursor, and any AI coding assistant." },
  { q: "Lifetime updates — really?", a: "Yes. When a prompt is improved, you get the updated version automatically." },
];

export default function PromptPackageDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const pkg = getPromptPackageBySlug(slug);

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!pkg) {
    return (
      <div className="min-h-screen bg-[#0a0e17] text-white flex items-center justify-center px-6">
        <div className="max-w-md text-center">
          <Library className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-3">Package not found</h1>
          <p className="text-gray-400 mb-6">The prompt package you're looking for doesn't exist.</p>
          <Link to="/services/prompt-packages">
            <Button className="bg-red-600 hover:bg-red-500 text-white">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Prompt Packages
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      serviceType: "Prompt Package",
      service_name: `Prompt Package — ${pkg.name}`,
      amount_cents: pkg.price * 100,
      description: pkg.short_description,
      details: { package: pkg.name, slug: pkg.slug },
    });
    navigate("/cart");
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO
        pageName="PromptPackageDetail"
        title={`${pkg.name} — Prompt Package`}
        description={pkg.short_description}
      />

      {/* Hero */}
      <section className="relative pt-16 pb-10 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]" />
        <div className="container mx-auto px-6 relative max-w-5xl">
          <Link
            to="/services/prompt-packages"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> All Prompt Packages
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 mb-5">
                <Library className="w-3.5 h-3.5 text-gray-300" />
                <span className="text-xs text-gray-300">Prompt Package</span>
                {pkg.badge && (
                  <span className="bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                    {pkg.badge}
                  </span>
                )}
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">{pkg.name}</h1>
              <p className="text-lg text-gray-300 mb-6">{pkg.tagline}</p>
              <p className="text-gray-400 leading-relaxed">{pkg.long_description}</p>
            </div>

            {/* Buy Card */}
            <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 h-fit">
              <div className="mb-4">
                <span className="text-4xl font-bold text-white">{pkg.priceLabel}</span>
                <span className="text-gray-500 text-sm ml-2">one-time</span>
              </div>
              <Button
                onClick={handleAddToCart}
                className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-6 text-base rounded-lg shadow-lg shadow-red-500/25"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
              <p className="text-xs text-gray-500 text-center mt-3">
                Instant access · Lifetime updates
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-12 bg-[#0d1117]">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-2xl font-bold text-white mb-6">What's Included</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {pkg.features.map((feat, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-[#161b22] border border-gray-800 rounded-lg px-5 py-4"
              >
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best For */}
      <section className="py-12">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-2xl font-bold text-white mb-6">Best For</h2>
          <div className="grid sm:grid-cols-3 gap-3">
            {pkg.best_for.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-[#161b22] border border-gray-800 rounded-lg px-5 py-4"
              >
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceFAQ items={faqItems} />

      {/* Other Packages */}
      <section className="py-12 bg-[#0d1117]">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-2xl font-bold text-white mb-6">Other Packages</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {promptPackages
              .filter((p) => p.slug !== pkg.slug)
              .map((other) => (
                <Link
                  key={other.slug}
                  to={`/services/prompt-packages/${other.slug}`}
                  className="bg-[#161b22] border border-gray-800 hover:border-gray-700 rounded-xl p-5 transition-colors"
                >
                  <h3 className="text-white font-semibold mb-1">{other.name}</h3>
                  <p className="text-gray-400 text-xs mb-3">{other.tagline}</p>
                  <p className="text-white font-bold">{other.priceLabel}</p>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}