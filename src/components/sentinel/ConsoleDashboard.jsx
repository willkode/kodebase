import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Shield, AlertTriangle, AlertCircle, Info, ChevronRight } from "lucide-react";
import moment from "moment";

const SEVERITY_CONFIG = {
  CRITICAL: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400", dot: "bg-red-500" },
  HIGH: { bg: "bg-orange-500/10", border: "border-orange-500/30", text: "text-orange-400", dot: "bg-orange-500" },
  MEDIUM: { bg: "bg-yellow-500/10", border: "border-yellow-500/30", text: "text-yellow-400", dot: "bg-yellow-500" },
  LOW: { bg: "bg-blue-500/10", border: "border-blue-500/30", text: "text-blue-400", dot: "bg-blue-500" },
};

const HEALTH_CONFIG = {
  CLEAN: { bg: "bg-emerald-500/10", border: "border-emerald-500/30", text: "text-emerald-400", label: "Clean" },
  WATCH: { bg: "bg-yellow-500/10", border: "border-yellow-500/30", text: "text-yellow-400", label: "Watch" },
  ALERT: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400", label: "Alert" },
};

export default function ConsoleDashboard({ onNavigate }) {
  const { data: events = [], isLoading: eventsLoading } = useQuery({
    queryKey: ["security-events"],
    queryFn: () => base44.entities.SecurityEvent.list("-created_date", 50),
  });

  const { data: apps = [], isLoading: appsLoading } = useQuery({
    queryKey: ["monitored-apps"],
    queryFn: () => base44.entities.SecurityMonitoredApp.list(),
  });

  const openEvents = events.filter(e => e.status === "open" || e.status === "reviewing");
  const severityCounts = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 };
  openEvents.forEach(e => { if (severityCounts[e.severity] !== undefined) severityCounts[e.severity]++; });

  const recentUnresolved = events.filter(e => e.status === "open").slice(0, 10);

  if (eventsLoading || appsLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-6 h-6 border-2 border-gray-600 border-t-red-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Severity Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {Object.entries(severityCounts).map(([sev, count]) => {
          const c = SEVERITY_CONFIG[sev];
          return (
            <div key={sev} className={`${c.bg} border ${c.border} rounded-xl p-4`}>
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-2.5 h-2.5 rounded-full ${c.dot}`} />
                <span className={`text-xs font-bold uppercase tracking-wider ${c.text}`}>{sev}</span>
              </div>
              <div className="text-3xl font-black text-white">{count}</div>
              <div className="text-xs text-gray-500 mt-1">open events</div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Monitored Apps */}
        <div className="bg-[#0f1524] border border-white/5 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wide">Monitored Apps</h3>
            <button onClick={() => onNavigate("apps")} className="text-xs text-gray-500 hover:text-red-400 flex items-center gap-1">
              View all <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          {apps.length === 0 ? (
            <p className="text-gray-600 text-xs">No apps monitored yet. Add one in the Apps tab.</p>
          ) : (
            <div className="space-y-3">
              {apps.slice(0, 5).map(app => {
                const hc = HEALTH_CONFIG[app.health_status] || HEALTH_CONFIG.CLEAN;
                return (
                  <div key={app.id} className="flex items-center justify-between">
                    <div>
                      <span className="text-sm text-white font-medium">{app.app_name}</span>
                      <span className="text-xs text-gray-600 ml-2">{app.app_id}</span>
                    </div>
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${hc.bg} ${hc.text} ${hc.border} border`}>
                      {hc.label}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Events */}
        <div className="lg:col-span-2 bg-[#0f1524] border border-white/5 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wide">Recent Unresolved</h3>
            <button onClick={() => onNavigate("events")} className="text-xs text-gray-500 hover:text-red-400 flex items-center gap-1">
              View all <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          {recentUnresolved.length === 0 ? (
            <div className="text-center py-8">
              <Shield className="w-8 h-8 text-emerald-500/40 mx-auto mb-2" />
              <p className="text-gray-500 text-xs">All clear — no open security events.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {recentUnresolved.map(evt => {
                const sc = SEVERITY_CONFIG[evt.severity] || SEVERITY_CONFIG.LOW;
                return (
                  <div key={evt.id} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-white/[0.02] transition-colors">
                    <div className={`w-2 h-2 rounded-full ${sc.dot} mt-1.5 flex-shrink-0`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-[10px] font-bold uppercase ${sc.text}`}>{evt.severity}</span>
                        <span className="text-xs text-white font-medium truncate">{evt.threat_pattern}</span>
                        <span className="text-[10px] text-gray-600">{evt.app_name}</span>
                      </div>
                      <p className="text-xs text-gray-500 truncate mt-0.5">{evt.payload_summary || evt.entity_name}</p>
                    </div>
                    <span className="text-[10px] text-gray-600 flex-shrink-0">{moment(evt.detected_at || evt.created_date).fromNow()}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}