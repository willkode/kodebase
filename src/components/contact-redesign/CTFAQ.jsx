import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ITEMS = [
  {
    q: "How fast will I get a reply?",
    a: "I personally respond to every message within 24 hours, Monday through Friday.",
  },
  {
    q: "Do you take on small projects?",
    a: "Yes — small features, fixes, and one-off builds are welcome. For ongoing work, check out KodeCare.",
  },
  {
    q: "I have an emergency. What do I do?",
    a: "If your app is broken or stuck, the ER Service is built for fast turnaround. Mention 'urgent' in your subject line.",
  },
  {
    q: "Can we schedule a call instead?",
    a: "Absolutely — book a Kode Session for a live screen-share, or mention it in your message and we'll find time.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Yes. Send your NDA along with your project details and I'll review and sign before we go deeper.",
  },
  {
    q: "What info should I include?",
    a: "What you're building, where you're stuck, your timeline, and any links or screenshots that help.",
  },
];

export default function CTFAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            FAQ
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            Quick answers before you message.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className={`text-left bg-[#161b22] border rounded-xl p-5 transition-all hover:border-gray-600 ${
                  isOpen ? "border-red-500/30" : "border-gray-800"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-white text-sm font-semibold">{item.q}</h3>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
                <AnimatePresence>
                  {isOpen && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-gray-400 text-sm leading-relaxed mt-3 overflow-hidden"
                    >
                      {item.a}
                    </motion.p>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}