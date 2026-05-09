import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative bg-[#0a0e17] py-24 md:py-32 border-t border-white/[0.04] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-red-600/15 rounded-full blur-[180px] pointer-events-none" />

      <div className="relative container mx-auto px-6 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.02] mb-6">
            Stop shipping{" "}
            <span className="bg-gradient-to-r from-red-400 via-rose-400 to-orange-300 bg-clip-text text-transparent">
              fragile apps.
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-400 max-w-xl mx-auto leading-relaxed mb-10">
            One conversation. Clear plan. Fixed price. Let's get your app to where
            it should be.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
            <Link to="/services/hire-me" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto h-12 px-7 bg-white text-black hover:bg-gray-100 font-semibold text-base rounded-xl shadow-lg transition-all hover:-translate-y-0.5">
                Hire me for a project
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/services/kode-sessions" className="w-full sm:w-auto">
              <Button
                variant="outline"
                className="w-full sm:w-auto h-12 px-7 border-white/15 bg-white/[0.03] text-white hover:bg-white/[0.08] hover:text-white font-semibold text-base rounded-xl transition-all"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Book a session
              </Button>
            </Link>
          </div>

          <p className="text-sm text-gray-500">
            Replies in under 24 hours · No-pressure intake · 30-day guarantee
          </p>
        </motion.div>
      </div>
    </section>
  );
}