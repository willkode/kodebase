import React from "react";
import PPPackageCard from "./PPPackageCard";

export default function PPPackagesGrid({ packages, onSelect }) {
  return (
    <section id="packages" className="border-b border-gray-800/50 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            The Kode Marketing Engine
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
            Pick a system. Or get the bundle.
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            Each package can be installed yourself or done-for-you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {packages.map((pkg) => (
            <PPPackageCard
              key={pkg.slug}
              pkg={pkg}
              onSelect={onSelect}
              featured={!!pkg.badge}
            />
          ))}
        </div>
      </div>
    </section>
  );
}