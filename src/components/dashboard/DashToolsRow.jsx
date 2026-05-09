import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Rocket, Bug, Shield, ArrowRight } from "lucide-react";

const TOOLS = [
  {
    name: "MVP Studio",
    description: "Plan, map, and ship your MVPs",
    href: createPageUrl("MVPVault"),
    Icon: Rocket,
  },
  {
    name: "Code Review",
    description: "AI-powered code analysis",
    href: createPageUrl("CodeReview"),
    Icon: Bug,
  },
  {
    name: "KodeAudit",
    description: "Security & RLS scans",
    href: "/kodeaudit/tool",
    Icon: Shield,
  },
];

export default function DashToolsRow() {
  return (
    <section>
      <h2 className="font-h2v2 text-lg font-bold text-white mb-4">Quick Access</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {TOOLS.map(({ name, description, href, Icon }) => (
          <Link key={name} to={href} className="block">
            <div className="group h-full p-5 rounded-xl bg-[#161b22] border border-gray-800 hover:border-red-500/40 transition-all hover:-translate-y-0.5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center group-hover:bg-red-500/15 transition-colors">
                  <Icon className="w-4 h-4 text-red-400" />
                </div>
                <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-red-400 group-hover:translate-x-0.5 transition-all" />
              </div>
              <h3 className="font-h2v2 font-bold text-white text-base mb-1">
                {name}
              </h3>
              <p className="text-xs text-gray-500">{description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}