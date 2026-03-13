import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function ServiceHero({ badge, badgeIcon: BadgeIcon, headline, highlightedText, subheadline, priceCallout, buttons, accentColor = "red", glowColors }) {
  const glowLeft = glowColors?.[0] || `${accentColor}-600/20`;
  const glowRight = glowColors?.[1] || `${accentColor}-500/10`;

  return (
    <section className="relative pt-20 pb-16 overflow-hidden">
      <div className={`absolute top-20 left-10 w-72 h-72 bg-${glowLeft} rounded-full blur-[120px]`} />
      <div className={`absolute bottom-20 right-20 w-96 h-96 bg-${glowRight} rounded-full blur-[150px]`} />
      <div className="container mx-auto px-6 relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto text-center">
          {badge && (
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8">
              {BadgeIcon && <BadgeIcon className="w-4 h-4 text-gray-300" />}
              <span className="text-sm text-gray-300">{badge}</span>
            </div>
          )}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            {headline}{" "}
            {highlightedText && (
              <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">{highlightedText}</span>
            )}
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-6 leading-relaxed">
            {subheadline}
          </p>
          {priceCallout && (
            <p className="text-gray-200 text-base mb-8 font-medium">{priceCallout}</p>
          )}
          {buttons && (
            <div className="flex flex-wrap items-center justify-center gap-4">
              {buttons.map((btn, i) => (
                <Button
                  key={i}
                  onClick={btn.onClick}
                  className={i === 0
                    ? "bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-base font-semibold rounded-lg shadow-lg shadow-red-500/25"
                    : "bg-white/10 border border-white/20 text-white hover:bg-white/20 px-8 py-6 text-base font-semibold rounded-lg"
                  }
                >
                  {btn.label}
                </Button>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}