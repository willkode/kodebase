import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function ServiceHero({ badge, badgeIcon: BadgeIcon, headline, highlightedText, subheadline, priceCallout, buttons }) {
  return (
    <section className="relative pt-20 pb-16 overflow-hidden min-h-[60vh] flex items-center">
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-[150px]" />
      <div className="container mx-auto px-6 relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto text-center">
          {badge && (
            <div className="inline-flex items-center gap-2 bg-slate-100 border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-full px-4 py-2 mb-8">
              {BadgeIcon && <BadgeIcon className="w-4 h-4 text-slate-700 dark:text-gray-300" />}
              <span className="text-sm text-slate-700 dark:text-gray-300">{badge}</span>
            </div>
          )}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-slate-900 dark:text-white">
            {headline}{" "}
            {highlightedText && (
              <span className="bg-gradient-to-r from-red-600 to-orange-500 dark:from-red-400 dark:to-orange-400 bg-clip-text text-transparent">{highlightedText}</span>
            )}
          </h1>
          <p className="text-slate-700 dark:text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-6 leading-relaxed">
            {subheadline}
          </p>
          {priceCallout && (
            <p className="text-base mb-8 font-medium"><span className="bg-red-50 border border-red-500/30 dark:bg-white/10 dark:border-white/10 rounded-full px-4 py-1.5 text-red-700 dark:text-red-400">{priceCallout}</span></p>
          )}
          {buttons && (
            <div className="flex flex-wrap items-center justify-center gap-4">
              {buttons.map((btn, i) => (
                <Button
                   key={i}
                   onClick={btn.onClick}
                   className={i === 0
                     ? "bg-[#01091d] hover:bg-[#0a1a3a] dark:bg-red-600 dark:hover:bg-red-500 text-white px-8 py-6 text-base font-bold uppercase tracking-wide rounded-lg shadow-lg shadow-red-500/25"
                     : "border-red-500/60 bg-transparent text-slate-900 hover:bg-slate-100 hover:text-slate-900 dark:text-white dark:hover:bg-white/5 dark:hover:text-white px-8 py-6 text-base font-semibold rounded-lg border"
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