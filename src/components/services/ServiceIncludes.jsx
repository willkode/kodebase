import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function ServiceIncludes({ title = "What's Included", items, columns = 4 }) {
  const gridCols = columns === 3 ? "sm:grid-cols-3" : columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section className="py-16 bg-slate-50 dark:bg-[#0d1117]">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-12">{title}</h2>
        <div className={`grid ${gridCols} gap-6 max-w-5xl mx-auto`}>
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-gray-800 rounded-xl p-6 shadow-sm dark:shadow-none"
            >
              {item.icon && <item.icon className="w-7 h-7 text-red-700 dark:text-red-400 mb-3" />}
              <h3 className="text-slate-900 dark:text-white font-semibold mb-2">{item.title}</h3>
              {item.desc && <p className="text-slate-700 dark:text-gray-400 text-sm">{item.desc}</p>}
              {item.items && (
                <ul className="space-y-1.5 mt-2">
                  {item.items.map((point, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-slate-700 dark:text-gray-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}