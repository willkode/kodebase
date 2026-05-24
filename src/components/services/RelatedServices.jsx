import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/**
 * RelatedServices — SEO-friendly internal linking block.
 * Drop this near the bottom of any service page to cross-link siblings.
 *
 * Usage:
 *   <RelatedServices items={[
 *     { title: "Security Audit + Fix", desc: "Lock down auth & RLS", href: "/services/security-audit" },
 *     ...
 *   ]} />
 */
export default function RelatedServices({
  heading = "Related services",
  subheading = "Other ways I help builders ship and scale.",
  items = [],
}) {
  if (!items?.length) return null;

  return (
    <section className="border-t border-gray-800/50 bg-[#0a0e17]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            Keep exploring
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight">
            {heading}
          </h2>
          {subheading && (
            <p className="text-gray-400 mt-3 text-base leading-relaxed">
              {subheading}
            </p>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {items.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="group block rounded-xl p-6 bg-[#161b22] border border-gray-800 hover:border-red-500/40 transition-all hover:-translate-y-0.5"
            >
              <div className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-2">
                {item.label || "Service"}
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                {item.desc}
              </p>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-red-400 group-hover:text-red-300 transition-colors">
                Learn more
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}