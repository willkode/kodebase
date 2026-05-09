import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ResourcesHireCTA() {
  return (
    <div className="bg-gradient-to-br from-red-600/20 to-orange-600/10 border border-red-500/30 rounded-2xl p-6">
      <p className="text-[11px] uppercase tracking-widest text-red-400 font-bold mb-2">
        Need Help?
      </p>
      <h4 className="text-white font-bold text-base leading-snug mb-2">
        Work 1-on-1 with Will Kode
      </h4>
      <p className="text-gray-400 text-xs leading-relaxed mb-4">
        Get expert help building, debugging, or shipping your app.
      </p>
      <Link
        to="/services/hire-me"
        className="group inline-flex items-center justify-center gap-1.5 w-full bg-red-600 hover:bg-red-500 text-white text-xs font-bold py-2.5 px-4 rounded-lg transition-colors"
      >
        Hire Me
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </div>
  );
}