import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Plus, Server, ChevronDown, ChevronUp } from "lucide-react";
import moment from "moment";
import { toast } from "sonner";

const HEALTH_COLORS = {
  CLEAN: { bg: "bg-emerald-500/10", border: "border-emerald-500/30", text: "text-emerald-400" },
  WATCH: { bg: "bg-yellow-500/10", border: "border-yellow-500/30", text: "text-yellow-400" },
  ALERT: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400" },
};

export default function ConsoleMonitoredApps() {
  const [showAdd, setShowAdd] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [newApp, setNewApp] = useState({ app_id: "", app_name: "", owner_email: "", protected_entities_json: "", notes: "" });
  const queryClient = useQueryClient();

  const { data: apps = [], isLoading } = useQuery({
    queryKey: ["monitored-apps"],
    queryFn: () => base44.entities.SecurityMonitoredApp.list("-created_date"),
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.SecurityMonitoredApp.create(data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["monitored-apps"] }); setShowAdd(false); setNewApp({ app_id: "", app_name: "", owner_email: "", protected_entities_json: "", notes: "" }); toast.success("App added"); },
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, is_active }) => base44.entities.SecurityMonitoredApp.update(id, { is_active }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["monitored-apps"] }),
  });

  if (isLoading) return <div className="flex justify-center py-12"><div className="w-6 h-6 border-2 border-gray-600 border-t-red-500 rounded-full animate-spin" /></div>;

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Button size="sm" className="bg-red-600 hover:bg-red-500 text-white text-xs gap-1" onClick={() => setShowAdd(!showAdd)}>
          <Plus className="w-3.5 h-3.5" /> Add App
        </Button>
      </div>

      {showAdd && (
        <div className="bg-[#0f1524] border border-white/5 rounded-xl p-4 mb-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <Input placeholder="App ID (e.g. app_my_project)" value={newApp.app_id} onChange={e => setNewApp({...newApp, app_id: e.target.value})} className="bg-[#080c14] border-white/10 text-white text-xs" />
            <Input placeholder="App Name" value={newApp.app_name} onChange={e => setNewApp({...newApp, app_name: e.target.value})} className="bg-[#080c14] border-white/10 text-white text-xs" />
            <Input placeholder="Owner Email" value={newApp.owner_email} onChange={e => setNewApp({...newApp, owner_email: e.target.value})} className="bg-[#080c14] border-white/10 text-white text-xs" />
            <Input placeholder='Entities (e.g. User, Settings, Config)' value={newApp.protected_entities_json} onChange={e => setNewApp({...newApp, protected_entities_json: e.target.value})} className="bg-[#080c14] border-white/10 text-white text-xs" />
          </div>
          <Textarea placeholder="Notes (optional)" value={newApp.notes} onChange={e => setNewApp({...newApp, notes: e.target.value})} className="mt-2 bg-[#080c14] border-white/10 text-white text-xs min-h-[50px]" />
          <Button size="sm" className="mt-2 bg-red-600 hover:bg-red-500 text-white text-xs" onClick={() => createMutation.mutate(newApp)} disabled={!newApp.app_id || !newApp.app_name}>
            Save App
          </Button>
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {apps.length === 0 ? (
          <div className="col-span-full bg-[#0f1524] border border-white/5 rounded-xl p-8 text-center">
            <Server className="w-8 h-8 text-gray-700 mx-auto mb-2" />
            <p className="text-gray-600 text-xs">No monitored apps yet. Add your first app above.</p>
          </div>
        ) : apps.map(app => {
          const hc = HEALTH_COLORS[app.health_status] || HEALTH_COLORS.CLEAN;
          const isExpanded = expanded === app.id;
          let entities = [];
          try { entities = JSON.parse(app.protected_entities_json || "[]"); } catch { entities = app.protected_entities_json ? app.protected_entities_json.split(",").map(s => s.trim()) : []; }

          return (
            <div key={app.id} className="bg-[#0f1524] border border-white/5 rounded-xl overflow-hidden">
              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-white font-bold text-sm">{app.app_name}</h3>
                    <p className="text-gray-600 text-[10px] mt-0.5">{app.app_id}</p>
                  </div>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${hc.bg} ${hc.text} ${hc.border}`}>
                    {app.health_status || "CLEAN"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-gray-500">
                  <span>{app.owner_email || "No owner set"}</span>
                  <span>{app.last_scan_at ? moment(app.last_scan_at).fromNow() : "Never scanned"}</span>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                  <Switch checked={app.is_active !== false} onCheckedChange={val => toggleMutation.mutate({ id: app.id, is_active: val })} />
                  <button onClick={() => setExpanded(isExpanded ? null : app.id)} className="text-gray-500 hover:text-white text-[10px] flex items-center gap-1">
                    Details {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  </button>
                </div>
              </div>
              {isExpanded && (
                <div className="px-4 pb-4 border-t border-white/5 pt-3">
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider">Monitored Entities</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {entities.length === 0 ? (
                      <span className="text-gray-600 text-[10px]">None configured</span>
                    ) : entities.map((ent, i) => (
                      <span key={i} className="text-[10px] bg-white/5 text-gray-300 px-2 py-0.5 rounded">{ent}</span>
                    ))}
                  </div>
                  {app.notes && <p className="text-gray-500 text-[10px] mt-2">{app.notes}</p>}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}