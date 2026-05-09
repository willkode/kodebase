import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowRight, Sparkles, Rocket, Play } from "lucide-react";

const STAGE_LABELS = {
  idea: "Idea",
  mapped: "Mapped",
  tasks_generated: "Tasks Ready",
  in_progress: "In Progress",
  launched: "Launched",
  archived: "Archived",
};

export default function DashResumeCard({ projects = [] }) {
  // Pick the best "resume" target: most recently updated active project
  const activeProjects = projects.filter(
    (p) => p.stage !== "archived" && p.stage !== "launched"
  );
  const resumeTarget = activeProjects[0] || null;

  // Empty state — no projects at all
  if (projects.length === 0) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-gray-800 bg-[#161b22]">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-red-500/10 border border-red-500/30">
              <Sparkles className="w-3 h-3 text-red-400" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-red-300">
                Get started
              </span>
            </div>
            <h2 className="font-h2v2 text-2xl md:text-3xl font-bold text-white tracking-tight mb-2">
              Start your first MVP
            </h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              Map your idea, generate tasks, and ship — all in one place.
            </p>
          </div>
          <Link to={createPageUrl("MVPWizard")} className="shrink-0">
            <button className="group inline-flex items-center justify-center gap-2 px-6 h-12 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/20 hover:shadow-red-600/40">
              <Rocket className="w-4 h-4" />
              Create MVP
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </Link>
        </div>
      </div>
    );
  }

  // Resume state — has an active project
  if (resumeTarget) {
    const stageLabel = STAGE_LABELS[resumeTarget.stage] || "Active";
    return (
      <div className="relative overflow-hidden rounded-2xl border border-gray-800 bg-[#161b22] hover:border-red-500/40 transition-colors">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-bold uppercase tracking-widest text-red-400 mb-2">
              Pick up where you left off
            </div>
            <h2 className="font-h2v2 text-2xl md:text-3xl font-bold text-white tracking-tight mb-2 truncate">
              {resumeTarget.name}
            </h2>
            <div className="flex items-center gap-3 text-sm">
              <span className="px-2.5 py-0.5 rounded-full bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-semibold">
                {stageLabel}
              </span>
              {resumeTarget.description && (
                <span className="text-gray-500 line-clamp-1">
                  {resumeTarget.description}
                </span>
              )}
            </div>
          </div>
          <Link
            to={createPageUrl("ProjectOverview") + `?id=${resumeTarget.id}`}
            className="shrink-0"
          >
            <button className="group inline-flex items-center justify-center gap-2 px-6 h-12 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/20 hover:shadow-red-600/40">
              <Play className="w-4 h-4" fill="currentColor" />
              Continue
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </Link>
        </div>
      </div>
    );
  }

  // All projects launched/archived — encourage starting something new
  return (
    <div className="relative overflow-hidden rounded-2xl border border-gray-800 bg-[#161b22]">
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="relative p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="max-w-xl">
          <div className="text-[10px] font-bold uppercase tracking-widest text-red-400 mb-2">
            Nice work
          </div>
          <h2 className="font-h2v2 text-2xl md:text-3xl font-bold text-white tracking-tight mb-2">
            Ready for the next one?
          </h2>
          <p className="text-gray-400 text-sm md:text-base">
            All your projects are launched or archived. Start something new.
          </p>
        </div>
        <Link to={createPageUrl("MVPWizard")} className="shrink-0">
          <button className="group inline-flex items-center justify-center gap-2 px-6 h-12 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/20 hover:shadow-red-600/40">
            <Rocket className="w-4 h-4" />
            Start New MVP
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </Link>
      </div>
    </div>
  );
}