import React from "react";
import { Link } from "react-router-dom";
import { Quote, Star, ArrowRight } from "lucide-react";

const TESTIMONIALS = [
{
  quote:
  "Will fixed in 2 hours what my dev team couldn't fix in 2 weeks. My app is finally live and the security holes are patched.",
  name: "Sarah M.",
  role: "SaaS Founder"
},
{
  quote:
  "Best $99 I ever spent. The Kode Session unblocked my project completely — Will showed me exactly how to prompt and what to build.",
  name: "Marcus T.",
  role: "Vibe Coder"
},
{
  quote:
  "I thought I needed a full agency. I needed Will. Shipped my MVP in 3 weeks for a fraction of what others quoted me.",
  name: "Priya K.",
  role: "Indie Founder"
}];


export default function V2Proof() {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="max-w-2xl mb-14">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-4">
            Client results
          </div>
          <h2 className="font-h2v2 text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-5">
            Founders ship with me.
          </h2>
          <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
            SaaS founders, agencies, and serious operators hire me to build, fix, and secure their Base44 apps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, idx) =>
          <div
            key={idx}
            className="p-7 rounded-2xl bg-[#161b22] border border-gray-800 hover:border-red-500/30 transition-all duration-200 flex flex-col">
            
              <Quote className="w-7 h-7 text-red-400/40 mb-4" />
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, i) =>
              <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
              )}
              </div>
              <p className="text-gray-300 leading-relaxed mb-6 flex-1">"{t.quote}"</p>
              <div className="pt-5 border-t border-gray-800">
                <div className="font-semibold text-white text-sm">{t.name}</div>
                <div className="text-xs text-gray-500 mt-0.5">{t.role}</div>
              </div>
            </div>
          )}
        </div>

        {/* About strip */}
        <div className="mt-16 p-8 md:p-12 rounded-2xl bg-gradient-to-br from-[#161b22] to-[#0d1117] border border-gray-800 flex flex-col md:flex-row items-center gap-8">
          <div className="w-28 h-28 md:w-32 md:h-32 rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shrink-0 shadow-xl shadow-red-500/20">
            <span className="font-h2v2 text-5xl font-bold text-white">WK</span>
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-2">
              About Will Kode
            </div>
            <h3 className="font-h2v2 text-2xl md:text-3xl font-bold text-white mb-3 tracking-tight">
              Senior developer. Certified Base44 Expert. Built to ship.
            </h3>
            <p className="text-gray-400 leading-relaxed mb-5 max-w-2xl">
              Full-stack since 1997. 20+ years building production apps, 15+ years in marketing, and 500+ projects shipped. Certified Base44 Expert, OG Partner, and Founding Ambassador. I architect, secure, and scale the apps founders bet their business on.
            </p>
            <Link to="/About" className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-semibold text-sm">
              More about Will
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>);

}