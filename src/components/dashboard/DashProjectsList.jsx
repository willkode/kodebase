import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowRight, Plus, ChevronRight, Rocket, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const STAGE_CONFIG = {
  idea: { label: "Idea", color: "text-amber-300", bg: "bg-amber-500/15", border: "border-amber-500/25" },
  mapped: { label: "Mapped", color: "text-blue-300", bg: "bg-blue-500/15", border: "border-blue-500/25" },
  tasks_generated: { label: "Tasks Ready", color: "text-cyan-300", bg: "bg-cyan-500/15", border: "border-cyan-500/25" },
  in_progress: { label: "In Progress", color: "text-red-300", bg: "bg-red-500/15", border: "border-red-500/25" },
  launched: { label: "Launched", color: "text-green-300", bg: "bg-green-500/15", border: "border-green-500/25" },
  archived: { label: "Archived", color: "text-gray-400", bg: "bg-gray-500/15", border: "border-gray-500/25" },
};

export default function DashProjectsList({ projects = [] }) {
  const visible = projects.slice(0, 5);

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-h2v2 text-lg font-bold text-white">Recent Projects</h2>
        <div className="flex items-center gap-2">
          <Link to={createPageUrl("MVPVault")}>
            <Button
              size="sm"
              className="bg-red-600 hover:bg-red-500 text-white text-xs font-semibold"
            >
              <Plus className="w-3.5 h-3.5 mr-1" />
              New Project
            </Button>
          </Link>
          <Link to={createPageUrl("MVPVault")}>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-white hover:bg-white/5 text-xs"
            >
              View all
              <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
            </Button>
          </Link>
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-800 bg-[#161b22]/50 p-10 text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
            <Rocket className="w-6 h-6 text-red-400" />
          </div>
          <h3 className="font-h2v2 text-lg font-bold text-white mb-1">
            No projects yet
          </h3>
          <p className="text-gray-500 text-sm mb-5 max-w-sm mx-auto">
            Create your first MVP and start building.
          </p>
          <Link to={createPageUrl("MVPWizard")}>
            <Button className="bg-red-600 hover:bg-red-500 text-white">
              <Sparkles className="w-4 h-4 mr-1.5" />
              Create MVP
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-2.5">
          {visible.map((project) => {
            const stage = STAGE_CONFIG[project.stage] || STAGE_CONFIG.idea;
            return (
              <Link
                key={project.id}
                to={createPageUrl("ProjectOverview") + `?id=${project.id}`}
                className="block"
              >
                <div className="group flex items-center justify-between gap-4 p-4 rounded-xl bg-[#161b22] border border-gray-800 hover:border-red-500/40 transition-all">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-lg ${stage.bg} ${stage.border} border flex items-center justify-center shrink-0`}
                    >
                      <span className={`text-sm font-bold ${stage.color}`}>
                        {project.name?.charAt(0)?.toUpperCase() || "P"}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-white text-sm group-hover:text-red-300 transition-colors truncate">
                        {project.name}
                      </h3>
                      <p className="text-xs text-gray-500 truncate max-w-md">
                        {project.description || "No description"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`hidden sm:inline-flex text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${stage.bg} ${stage.color} border ${stage.border}`}
                    >
                      {stage.label}
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-red-400 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}