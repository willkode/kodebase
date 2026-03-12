import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { AlertTriangle } from "lucide-react";
import moment from "moment";

export default function ConsoleActivityLog() {
  const { data: logs = [], isLoading } = useQuery({
    queryKey: ["actor-activity-logs"],
    queryFn: () => base44.entities.ActorActivityLog.list("-created_date", 100),
  });

  if (isLoading) {
    return <div className="flex justify-center py-20"><div className="w-6 h-6 border-2 border-gray-600 border-t-red-500 rounded-full animate-spin" /></div>;
  }

  return (
    <div className="bg-[#0f1524] border border-white/5 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-white/5">
              <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Actor</th>
              <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Entity</th>
              <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Event</th>
              <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Timestamp</th>
              <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Flagged</th>
              <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Event ID</th>
            </tr>
          </thead>
          <tbody>
            {logs.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-12 text-center text-gray-600">No activity logs recorded yet.</td></tr>
            ) : logs.map(log => (
              <tr key={log.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                <td className="px-4 py-3 text-white">{log.actor_email || "unknown"}</td>
                <td className="px-4 py-3 text-gray-400">{log.entity_name}</td>
                <td className="px-4 py-3 text-gray-400">{log.event_type}</td>
                <td className="px-4 py-3 text-gray-500">{moment(log.timestamp || log.created_date).format("MMM D, h:mm A")}</td>
                <td className="px-4 py-3">
                  {log.flagged ? (
                    <span className="inline-flex items-center gap-1 text-red-400 text-[10px] font-bold uppercase bg-red-500/10 px-2 py-0.5 rounded">
                      <AlertTriangle className="w-3 h-3" /> Flagged
                    </span>
                  ) : (
                    <span className="text-gray-600 text-[10px]">—</span>
                  )}
                </td>
                <td className="px-4 py-3 text-gray-600 text-[10px] font-mono">{log.security_event_id || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}