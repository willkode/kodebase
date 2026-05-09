import React from "react";
import { Folder, Clock, CheckSquare, TrendingUp } from "lucide-react";

export default function DashStatStrip({
  totalProjects = 0,
  activeTasks = 0,
  completedTasks = 0,
  inProgressProjects = 0,
}) {
  const stats = [
    { label: "Projects", value: totalProjects, Icon: Folder },
    { label: "Active Tasks", value: activeTasks, Icon: Clock },
    { label: "Completed", value: completedTasks, Icon: CheckSquare },
    { label: "In Progress", value: inProgressProjects, Icon: TrendingUp },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map(({ label, value, Icon }) => (
        <div
          key={label}
          className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#161b22] border border-gray-800"
        >
          <div className="w-9 h-9 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
            <Icon className="w-4 h-4 text-red-400" />
          </div>
          <div className="min-w-0">
            <div className="text-xl font-bold text-white leading-tight">
              {value}
            </div>
            <div className="text-[11px] text-gray-500 uppercase tracking-wider">
              {label}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}