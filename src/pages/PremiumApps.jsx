import React, { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, ExternalLink, Eye, Tag } from "lucide-react";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import { ROUTE_SEO } from "@/components/seo/seoConfig";
import AddToCartButton from "@/components/services/AddToCartButton";
import { trackEvent } from "@/components/GoogleAnalytics";

function formatPrice(app) {
  if (app.billing_type === "free" || app.price === 0) return "Free";
  if (typeof app.price === "number") {
    const formatted = `$${app.price.toFixed(2).replace(/\.00$/, "")}`;
    return app.billing_type === "subscription" ? `${formatted}/mo` : formatted;
  }
  return "Contact for pricing";
}

// AgencyOS launch promo — original price shown struck through
const ORIGINAL_PRICES = {
  "agencyos-premium": 297,
  "kodemail": 35,
};

function StatusBadge({ status }) {
  if (status === "coming_soon") {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-yellow-500/15 text-yellow-300 border border-yellow-500/30 px-2 py-0.5 rounded-full">
        Coming Soon
      </span>
    );
  }
  return null;
}

function AppCard({ app }) {
  const isComingSoon = app.status === "coming_soon";
  const isFree = app.billing_type === "free" || app.price === 0;
  const buyHref = app.purchase_url || app.preview_url || "#";
  const amountCents = Math.round((Number(app.price) || 0) * 100);
  const canAddToCart = !isComingSoon && !isFree && amountCents > 0;

  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl overflow-hidden flex flex-col hover:border-red-500/40 transition-colors">
      <div className="aspect-[16/9] bg-[#0d1117] border-b border-gray-800 overflow-hidden">
        {app.cover_image ? (
          <img
            src={app.cover_image}
            alt={app.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-700">
            <Sparkles className="w-10 h-10" />
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              {app.category && (
                <span className="text-[11px] font-medium uppercase tracking-wider text-red-400">
                  {app.category}
                </span>
              )}
              <StatusBadge status={app.status} />
            </div>
            <h3 className="text-lg font-bold text-white leading-tight">{app.name}</h3>
          </div>
          <div className="text-right shrink-0">
            {ORIGINAL_PRICES[app.slug] && app.price < ORIGINAL_PRICES[app.slug] && (
              <div className="text-xs text-gray-500 line-through leading-none mb-0.5">
                ${ORIGINAL_PRICES[app.slug]}
              </div>
            )}
            <div className="text-base font-bold text-white leading-tight">{formatPrice(app)}</div>
            {app.price_label && (
              <div className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider bg-red-500/15 text-red-300 border border-red-500/30 px-2 py-0.5 rounded-full">
                {app.price_label}
              </div>
            )}
            {!app.price_label && app.billing_type === "one_time" && app.price > 0 && (
              <div className="text-[10px] text-gray-500 uppercase tracking-wider">One-time</div>
            )}
          </div>
        </div>

        {app.tagline && (
          <p className="text-gray-400 text-sm mb-4 leading-relaxed">{app.tagline}</p>
        )}

        {Array.isArray(app.features) && app.features.length > 0 && (
          <ul className="space-y-1.5 mb-5 text-sm text-gray-400">
            {app.features.slice(0, 3).map((f, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-red-500 mt-0.5">•</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-center gap-2">
          {canAddToCart ? (
            <div className="flex-1">
              <AddToCartButton
                serviceType="premium_app"
                serviceName={app.name}
                amountCents={amountCents}
                description={app.tagline || ""}
                details={{
                  app_id: app.id,
                  slug: app.slug,
                  purchase_url: app.purchase_url,
                  preview_url: app.preview_url,
                  billing_type: app.billing_type,
                }}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold"
              >
                Buy Now
                <ArrowRight className="ml-2 w-4 h-4" />
              </AddToCartButton>
            </div>
          ) : !isComingSoon && isFree && buyHref !== "#" ? (
            <a
              href={buyHref}
              target={buyHref.startsWith("http") ? "_blank" : undefined}
              rel={buyHref.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex-1"
            >
              <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold">
                Get It
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </a>
          ) : (
            <Button disabled className="flex-1 bg-gray-800 text-gray-500 cursor-not-allowed">
              {isComingSoon ? "Coming Soon" : "Unavailable"}
            </Button>
          )}
          {app.preview_url && !isComingSoon && (
            <a
              href={app.preview_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View demo of ${app.name}`}
              onClick={() => trackEvent('premium_app_view_demo', {
                app_name: app.name,
                app_slug: app.slug,
                preview_url: app.preview_url,
              })}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-gray-700 text-gray-200 hover:text-white hover:border-gray-500 transition-colors text-sm font-medium"
            >
              <Eye className="w-4 h-4" />
              View Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PremiumApps() {
  const { data: apps, isLoading } = useQuery({
    queryKey: ["premium-apps"],
    queryFn: async () => {
      const list = await base44.entities.PremiumApp.filter(
        { status: { $in: ["published", "coming_soon"] } },
        "order_index"
      );
      return list || [];
    },
    initialData: [],
  });

  const featured = apps.filter((a) => a.is_featured);
  const rest = apps.filter((a) => !a.is_featured);

  useEffect(() => {
    if (!isLoading) {
      trackEvent('premium_apps_page_viewed', {
        total_apps: apps.length,
        featured_count: featured.length,
      });
    }
  }, [isLoading, apps.length, featured.length]);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO
        pageName="PremiumApps"
        title={ROUTE_SEO.premiumApps.title}
        description={ROUTE_SEO.premiumApps.description}
        url="https://kodebase.us/premium-apps"
      />
      {Array.isArray(apps) && apps.length > 0 && (
        <SchemaMarkup
          schema={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "KodeBase Premium Apps",
            description: ROUTE_SEO.premiumApps.description,
            itemListElement: apps.map((a, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: a.name,
              url: `https://kodebase.us/premium-apps`,
            })),
          }}
        />
      )}

      {/* Hero */}
      <section className="relative pt-16 pb-12 overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-red-600/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-orange-500/10 rounded-full blur-[150px]" />
        <div className="container mx-auto px-6 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-red-400" />
              <span className="text-sm text-gray-300">Premium Apps</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Premium Apps for{" "}
              <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                Builders
              </span>
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              Production-ready apps you can buy, deploy, and customize. Built by Will Kode.
            </p>
          </div>
        </div>
      </section>

      {/* List */}
      <section className="pb-20">
        <div className="container mx-auto px-6">
          {isLoading ? (
            <div className="flex justify-center py-24">
              <div className="w-8 h-8 border-4 border-gray-700 border-t-red-500 rounded-full animate-spin" />
            </div>
          ) : apps.length === 0 ? (
            <div className="bg-[#111827] border border-gray-800 rounded-xl p-12 text-center">
              <Sparkles className="w-10 h-10 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">More apps coming soon</h3>
              <p className="text-gray-400 max-w-md mx-auto">
                Premium apps are on the way. In the meantime, check out our{" "}
                <Link to="/services" className="text-red-400 hover:text-red-300 underline">
                  services
                </Link>{" "}
                or{" "}
                <Link to="/Tools" className="text-red-400 hover:text-red-300 underline">
                  free tools
                </Link>
                .
              </p>
            </div>
          ) : (
            <>
              {featured.length > 0 && (
                <div className="mb-12">
                  <div className="flex items-center gap-2 mb-6">
                    <Tag className="w-4 h-4 text-red-400" />
                    <h2 className="text-sm font-bold uppercase tracking-wider text-red-400">
                      Featured
                    </h2>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featured.map((app) => (
                      <AppCard key={app.id} app={app} />
                    ))}
                  </div>
                </div>
              )}

              {rest.length > 0 && (
                <div>
                  {featured.length > 0 && (
                    <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-6">
                      All Apps
                    </h2>
                  )}
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {rest.map((app) => (
                      <AppCard key={app.id} app={app} />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}