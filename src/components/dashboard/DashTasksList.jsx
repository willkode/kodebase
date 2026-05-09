import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { CheckSquare } from "lucide-react";

const STATUS_STYLE = {
  done: { dot: "bg-green-400", pill: "bg-green-500/15 text-green-300 border-green-500/25" },
  in_progress: { dot: "bg-red-400", pill: "bg-red-500/15 text-red-300 border-red-500/25" },
  blocked: { dot: "bg-amber-400", pill: "bg-amber-500/15 text-amber-300 border-amber-500/25" },
  todo: { dot: "bg-gray-500", pill: "bg-gray-700/40 text-gray-300 border-gray-600/40" },
};

export default function DashTasksList({ tasks = [] }) {
  const visible = tasks.slice(0, 6);

  return (
    <section>
      <h2 className="font-h2v2 text-lg font-bold text-white mb-4">Recent Tasks</h2>

      <div className="rounded-xl bg-[#161b22] border border-gray-800 p-3">
        {tasks.length === 0 ? (
          <div className="text-center py-10">
            <CheckSquare className="w-8 h-8 text-gray-700 mx-auto mb-2" />
            <p className="text-gray-500 text-sm">No tasks yet</p>
          </div>
        ) : (
          <div className="space-y-1">
            {visible.map((task) => {
              const style = STATUS_STYLE[task.status] || STATUS_STYLE.todo;
              return (
                <Link
                  key={task.id}
                  to={createPageUrl("TaskBoard") + `?projectId=${task.project_id}`}
                  className="block"
                >
                  <div className="flex items-center gap-3 px-2 py-2.5 rounded-lg hover:bg-white/5 transition-colors">
                    <div className={`w-2 h-2 rounded-full shrink-0 ${style.dot}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white truncate font-medium">
                        {task.title}
                      </p>
                      {task.category && (
                        <p className="text-[11px] text-gray-500 capitalize">
                          {task.category}
                        </p>
                      )}
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border shrink-0 ${style.pill}`}
                    >
                      {(task.status || "todo").replace("_", " ")}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}