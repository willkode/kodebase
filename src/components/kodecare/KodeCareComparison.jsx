import React from "react";
import { motion } from "framer-motion";
import { X, CheckCircle2 } from "lucide-react";

const without = [
  "Work starts and stops",
  "Every request feels reactive",
  "Slower turnaround on new needs",
  "Harder to build momentum",
  "Repeated onboarding and context switching",
];

const withCare = [
  "Dedicated monthly support",
  "Priority access",
  "Better continuity across tasks",
  "Lower hourly rate",
  "Ongoing progress instead of one-off fixes",
];

export default function KodeCareComparison() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Why Clients Choose KodeCare</h2>
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#161b22] border border-gray-800 rounded-xl p-6"
          >
            <h3 className="text-white font-semibold mb-4 text-lg">Without a Retainer</h3>
            <ul className="space-y-3">
              {without.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-400">
                  <X className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-red-600/10 to-orange-600/5 border border-red-500/20 rounded-xl p-6"
          >
            <h3 className="text-white font-semibold mb-4 text-lg">With KodeCare</h3>
            <ul className="space-y-3">
              {withCare.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-200">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
        <p className="text-center text-gray-400 text-sm mt-8 max-w-lg mx-auto">
          KodeCare is for businesses that do not just need help once. They need progress every month.
        </p>
      </div>
    </section>
  );
}