import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "Will found 14 critical RLS holes I had no idea existed. Fixed every single one in under a week. Worth every dollar.",
    author: "Marcus T.",
    role: "Founder, SaaS startup",
  },
  {
    quote:
      "I was 3 weeks deep on a Stripe integration and stuck. One Kode Session and it was working. Should have called him sooner.",
    author: "Priya R.",
    role: "Solo builder",
  },
  {
    quote:
      "The man's a wizard. He doesn't just fix it — he explains it so I never have to ask twice. KodeCare is the best money I spend monthly.",
    author: "Devon K.",
    role: "Indie hacker",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative bg-[#0a0e17] py-24 md:py-32 border-t border-white/[0.04]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="max-w-3xl mb-14 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-xs eyebrow text-gray-300 mb-5">
            Receipts
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.05]">
            Founders who stopped{" "}
            <span className="text-gray-500">guessing.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 hover:bg-white/[0.04] transition-all"
            >
              <Quote className="w-6 h-6 text-red-400/60 mb-4" />
              <p className="text-gray-200 leading-relaxed mb-6 text-[15px]">
                "{t.quote}"
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                <div>
                  <div className="text-sm font-semibold text-white">
                    {t.author}
                  </div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
                <div className="flex">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="w-3 h-3 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}