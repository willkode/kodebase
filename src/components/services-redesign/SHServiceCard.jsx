import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function SHServiceCard({ service, onSelect }) {
  const Icon = service.icon;
  return (
    <Link
      to={service.path}
      onClick={() => onSelect(service)}
      className="group flex flex-col bg-[#161b22] border border-gray-800 hover:border-red-500/50 rounded-2xl overflow-hidden transition-all hover:-translate-y-0.5"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-black">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] via-[#161b22]/30 to-transparent" />
        <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-black/70 backdrop-blur-sm border border-red-500/30 flex items-center justify-center">
          <Icon className="w-4 h-4 text-red-400" />
        </div>
        <div className="absolute top-3 right-3 inline-flex items-center px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-sm border border-white/10 text-[10px] font-semibold text-gray-200 tracking-wide uppercase">
          {service.price}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-white font-bold text-lg leading-tight mb-2 group-hover:text-red-400 transition-colors">
          {service.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-1">
          {service.desc}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-800/60">
          <span className="text-sm font-semibold text-red-400 group-hover:text-red-300 inline-flex items-center gap-1.5 transition-colors">
            {service.cta}
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </Link>
  );
}