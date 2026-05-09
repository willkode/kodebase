import React from "react";
import { motion } from "framer-motion";
import { Map, Lock } from "lucide-react";

export default function MMIdeaForm({ idea, setIdea, onGenerate, isLoggedIn }) {
  return (
    <section
      id="map-your-idea"
      className="relative border-b border-gray-800/50 scroll-mt-20"
    >
      {/* Soft glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-[1300px] mx-auto px-6 py-20 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-8">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
              Map your MVP
            </div>
            <h2 className="font-h2v2 text-3xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-4">
              Describe your idea.
            </h2>
            <p className="font-h2v2 text-lg text-gray-400 leading-relaxed max-w-xl mx-auto">
              The more detail you give, the better the map. Mention users, problems, key features — anything you've got.
            </p>
          </div>

          <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 md:p-8">
            <label
              htmlFor="mvp-idea-input"
              className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-3"
            >
              Your MVP idea
            </label>
            <textarea
              id="mvp-idea-input"
              className="w-full bg-[#0d1117] border border-gray-700 hover:border-gray-600 focus:border-red-500 focus:ring-1 focus:ring-red-500 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none min-h-[180px] resize-none transition-colors text-sm leading-relaxed"
              placeholder="Example: A platform where freelancers track time, send invoices, and collect payments — with Stripe integration and an AI assistant that summarizes weekly hours..."
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
            />

            <button
              onClick={onGenerate}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 h-14 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/25 hover:shadow-red-600/45 hover:-translate-y-0.5"
            >
              {isLoggedIn ? (
                <>
                  <Map className="w-4 h-4" />
                  Generate Project Map
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  Sign in to Generate
                </>
              )}
            </button>

            <p className="text-[11px] text-gray-500 text-center mt-4">
              Free to use. Your idea stays private.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}