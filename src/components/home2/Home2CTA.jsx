import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Shield, ChevronRight, Play } from "lucide-react";

export default function Home2CTA() {
  return (
    <section className="py-24 bg-[#0a0e17] border-t border-white/5 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[200px]" />

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase mb-4"
            style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
          >
            <span className="text-white">Ready to Secure </span>
            <span className="text-red-500">Your Apps?</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-md mx-auto mb-10">
            Deploy Sentinel in minutes. Protect your Base44 apps with AI-powered threat detection today.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to={createPageUrl("Sentinel")}>
              <Button className="bg-red-600 hover:bg-red-500 text-white px-8 py-6 text-base font-bold uppercase tracking-wider rounded-lg shadow-lg shadow-red-500/25 transition-all hover:shadow-red-500/40">
                <Shield className="w-5 h-5 mr-2" />
                Get Sentinel Free
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to={createPageUrl("Videos")}>
              <Button variant="outline" className="border-gray-700 bg-transparent text-white hover:bg-white/5 hover:text-white px-8 py-6 text-base rounded-lg">
                <Play className="w-5 h-5 mr-2" />
                Watch Tutorials
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}