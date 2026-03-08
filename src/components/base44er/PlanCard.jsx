import React from "react";
import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import TerminalPanel from "@/components/base44er/TerminalPanel";

export default function PlanCard({
  title,
  price,
  description,
  href,
  cta,
  featured = false,
  badge,
  oldPrice,
  note,
}) {
  return (
    <TerminalPanel
      title={featured ? "priority-service" : "service-plan"}
      prompt={featured ? "run base44er --review --fix" : "run base44er --review"}
      className={featured ? "border-[#8b2d2d] bg-[#140909] shadow-[0_0_0_1px_rgba(248,113,113,0.08),0_0_50px_rgba(239,68,68,0.16)]" : ""}
    >
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-[#c3ccd8]">{description}</p>
          </div>
          {badge && (
            <span className="rounded-full border border-red-500/40 bg-red-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-red-300">
              {badge}
            </span>
          )}
        </div>

        <div className="rounded-xl border border-[#1b2a3b] bg-[#0a111a] p-4">
          {oldPrice && <div className="mb-1 text-sm text-[#788395] line-through">{oldPrice}</div>}
          <div className="text-4xl font-bold text-white">{price}</div>
          {note && <div className="mt-1 text-sm text-red-300">{note}</div>}
        </div>

        <a href={href} target="_blank" rel="noopener noreferrer" className="block">
          <Button className={featured ? "w-full bg-red-600 text-white hover:bg-red-700" : "w-full border border-[#213248] bg-[#0f1825] text-white hover:bg-[#132031]"}>
            {featured ? <Zap className="mr-2 h-4 w-4" /> : <ArrowRight className="mr-2 h-4 w-4" />}
            {cta}
          </Button>
        </a>
      </div>
    </TerminalPanel>
  );
}