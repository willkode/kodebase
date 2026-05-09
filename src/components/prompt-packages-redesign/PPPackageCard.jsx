import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function PPPackageCard({ pkg, onSelect, featured = false }) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl overflow-hidden transition-all hover:-translate-y-0.5 ${
        featured
          ? "bg-gradient-to-b from-red-500/10 to-[#161b22] border-2 border-red-500/40"
          : "bg-[#161b22] border border-gray-800 hover:border-gray-700"
      }`}
    >
      {pkg.badge && (
        <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider">
          {pkg.badge}
        </span>
      )}

      {pkg.card_image && (
        <div className="relative aspect-video bg-black overflow-hidden border-b border-gray-800">
          <img
            src={pkg.card_image}
            alt={pkg.name}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] via-transparent to-transparent" />
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-white font-bold text-lg leading-tight mb-1">{pkg.name}</h3>
        <p className="text-gray-500 text-xs mb-5">{pkg.tagline}</p>

        <div className="mb-5">
          <div className="flex items-baseline gap-2 flex-wrap">
            {pkg.salePercent ? (
              <>
                <span className="text-4xl font-bold text-white tracking-tight">{pkg.salePriceLabel}</span>
                <span className="text-base text-gray-500 line-through">{pkg.priceLabel}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-green-600 text-white px-2 py-0.5 rounded-full">
                  {pkg.salePercent}% Off
                </span>
              </>
            ) : (
              <span className="text-4xl font-bold text-white tracking-tight">{pkg.priceLabel}</span>
            )}
            <span className="text-gray-500 text-xs">one-time</span>
          </div>
          {pkg.setup_total_label && (
            <p className="text-xs text-gray-500 mt-2">
              Done-for-you setup:{" "}
              {pkg.salePercent ? (
                <>
                  <span className="text-gray-300 font-semibold">{pkg.saleSetupTotalLabel}</span>{" "}
                  <span className="text-gray-600 line-through">{pkg.setup_total_label}</span>
                </>
              ) : (
                <span className="text-gray-300 font-semibold">{pkg.setup_total_label}</span>
              )}{" "}
              <span className="text-gray-600">(optional)</span>
            </p>
          )}
        </div>

        <p className="text-gray-300 text-sm leading-relaxed mb-5">{pkg.short_description}</p>

        <ul className="space-y-2 mb-6 flex-1">
          {pkg.features.slice(0, 5).map((feat, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-gray-300">
              <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <Link
          to={`/services/prompt-packages/${pkg.slug}`}
          onClick={() => onSelect && onSelect(pkg)}
          className={`group inline-flex items-center justify-center gap-2 w-full h-12 rounded-xl font-semibold text-sm transition-all ${
            featured
              ? "bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/30"
              : "bg-white/10 hover:bg-white/15 text-white border border-white/15 hover:border-white/25"
          }`}
        >
          View package
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}