import React from "react";
import { motion } from "framer-motion";
import { Zap, Clock, RefreshCw, CalendarCheck } from "lucide-react";

const points = [
  { icon: Zap, label: "Priority scheduling" },
  { icon: Clock, label: "Ongoing support access" },
  { icon: RefreshCw, label: "Better continuity across requests" },
  { icon: CalendarCheck, label: "Reserved monthly capacity" },
];

export default function KodeCarePriority() {
  return (
    <section className="py-16 bg-[#0d1117]">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl font-bold text-white text-center mb-6">Priority and Response</h2>
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed text-center mb-4">
          KodeCare clients receive priority scheduling over one-off work. Response times vary based on workload, complexity, and retainer level, but monthly clients move to the front of the line for ongoing support and active requests.
        </p>
        <p className="text-gray-400 text-sm text-center mb-10">
          Because time is reserved in advance each month, KodeCare clients benefit from better continuity, faster planning, and more reliable support.
        </p>
        <div className="grid grid-cols-2 gap-4">
          {points.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-[#161b22] border border-gray-800 rounded-lg p-4 flex items-center gap-3"
            >
              <p.icon className="w-5 h-5 text-red-400 flex-shrink-0" />
              <span className="text-gray-200 text-sm font-medium">{p.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}