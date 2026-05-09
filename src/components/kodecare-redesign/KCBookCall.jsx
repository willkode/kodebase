import React from "react";
import { Calendar, ArrowRight } from "lucide-react";

export default function KCBookCall() {
  return (
    <section id="call-section" className="border-b border-gray-800/50 bg-[#0d1117] scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 mb-5">
            <Calendar className="w-5 h-5 text-red-400" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
            Not sure which level fits?
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-7">
            Let's talk through what you need, how much support makes sense, and which plan is the right fit.
          </p>

          <a
            href="mailto:will@kodeagency.us?subject=KodeCare%20Call%20Request"
            className="group inline-flex items-center justify-center gap-2 px-7 h-13 py-3.5 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/30 hover:shadow-red-600/50"
          >
            Schedule a call
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>

          <p className="text-gray-500 text-xs mt-5">
            Or{" "}
            <a href="/book/onboarding" className="text-red-400 hover:text-red-300 font-medium underline">
              book an onboarding slot
            </a>
            {" "}to get started.
          </p>
        </div>
      </div>
    </section>
  );
}