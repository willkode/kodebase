import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { X } from "lucide-react";
import moment from "moment";
import { toast } from "sonner";

const SEVERITY_COLORS = {
  CRITICAL: "bg-red-500",
  HIGH: "bg-orange-500",
  MEDIUM: "bg-yellow-500",
  LOW: "bg-blue-500",
};

const STATUS_COLORS = {
  open: "text-red-400 bg-red-500/10",
  reviewing: "text-yellow-400 bg-yellow-500/10",
  resolved: "text-emerald-400 bg-emerald-500/10",
  ignored: "text-gray-400 bg-gray-500/10",
};

export default function ConsoleEventsFeed() {
  const [severity, setSeverity] = useState("all");
  const [status, setStatus] = useState("all");
  const [appFilter, setAppFilter] = useState("");
  const [selected, setSelected] = useState(null);
  const [notes, setNotes] = useState("");
  const queryClient = useQueryClient();

  const { data: events = [], isLoading } = useQuery({
    queryKey: ["security-events"],
    queryFn: () => base44.entities.SecurityEvent.list("-created_date", 100),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.SecurityEvent.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["security-events"] });
      toast.success("Event updated");
    },
  });

  const filtered = events.filter(e => {
    if (severity !== "all" && e.severity !== severity) return false;
    if (status !== "all" && e.status !== status) return false;
    if (appFilter && !e.app_name?.toLowerCase().includes(appFilter.toLowerCase())) return false;
    return true;
  });

  const handleStatusChange = (newStatus) => {
    if (!selected) return;
    const data = { status: newStatus };
    if (newStatus === "resolved") {
      data.resolved = true;
      data.resolved_at = new Date().toISOString();
    }
    if (notes.trim()) data.resolution_notes = notes;
    updateMutation.mutate({ id: selected.id, data });
    setSelected(null);
    setNotes("");
  };

  if (isLoading) {
    return <div className="flex justify-center py-20"><div className="w-6 h-6 border-2 border-gray-600 border-t-red-500 rounded-full animate-spin" /></div>;
  }

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <Select value={severity} onValueChange={setSeverity}>
          <SelectTrigger className="w-36 bg-[#0f1524] border-white/10 text-white text-xs"><SelectValue placeholder="Severity" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Severity</SelectItem>
            <SelectItem value="CRITICAL">Critical</SelectItem>
            <SelectItem value="HIGH">High</SelectItem>
            <SelectItem value="MEDIUM">Medium</SelectItem>
            <SelectItem value="LOW">Low</SelectItem>
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-36 bg-[#0f1524] border-white/10 text-white text-xs"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="reviewing">Reviewing</SelectItem>
            <SelectItem value="resolved">Resolved</SelectItem>
            <SelectItem value="ignored">Ignored</SelectItem>
          </SelectContent>
        </Select>
        <Input
          placeholder="Filter by app name..."
          value={appFilter}
          onChange={e => setAppFilter(e.target.value)}
          className="w-48 bg-[#0f1524] border-white/10 text-white text-xs placeholder:text-gray-600"
        />
      </div>

      {/* Table */}
      <div className="bg-[#0f1524] border border-white/5 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-white/5">
                <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Sev</th>
                <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">App</th>
                <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Entity</th>
                <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Actor</th>
                <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Pattern</th>
                <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Conf</th>
                <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Detected</th>
                <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={8} className="px-4 py-12 text-center text-gray-600">No events match your filters.</td></tr>
              ) : filtered.map(evt => (
                <tr
                  key={evt.id}
                  className="border-b border-white/[0.03] hover:bg-white/[0.02] cursor-pointer transition-colors"
                  onClick={() => { setSelected(evt); setNotes(evt.resolution_notes || ""); }}
                >
                  <td className="px-4 py-3">
                    <div className={`w-2.5 h-2.5 rounded-full ${SEVERITY_COLORS[evt.severity] || "bg-gray-500"}`} />
                  </td>
                  <td className="px-4 py-3 text-white font-medium">{evt.app_name}</td>
                  <td className="px-4 py-3 text-gray-400">{evt.entity_name || evt.function_name || "—"}</td>
                  <td className="px-4 py-3 text-gray-400 truncate max-w-[150px]">{evt.actor_email || "unauthenticated"}</td>
                  <td className="px-4 py-3 text-gray-300">{evt.threat_pattern}</td>
                  <td className="px-4 py-3 text-gray-400">{evt.confidence_score ?? "—"}%</td>
                  <td className="px-4 py-3 text-gray-500">{moment(evt.detected_at || evt.created_date).format("MMM D, h:mm A")}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${STATUS_COLORS[evt.status] || ""}`}>
                      {evt.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      <Dialog open={!!selected} onOpenChange={open => { if (!open) setSelected(null); }}>
        <DialogContent className="bg-[#0f1524] border-white/10 text-white max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white text-base font-bold">Event Detail</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <DetailField label="Severity" value={selected.severity} />
                <DetailField label="Status" value={selected.status} />
                <DetailField label="App" value={selected.app_name} />
                <DetailField label="Entity" value={selected.entity_name || "—"} />
                <DetailField label="Event Type" value={selected.event_type || "—"} />
                <DetailField label="Threat Pattern" value={selected.threat_pattern} />
                <DetailField label="Actor Email" value={selected.actor_email || "unauthenticated"} />
                <DetailField label="Actor Role" value={selected.actor_role || "—"} />
                <DetailField label="Confidence" value={`${selected.confidence_score ?? "—"}%`} />
                <DetailField label="Detected At" value={moment(selected.detected_at || selected.created_date).format("MMM D, YYYY h:mm A")} />
              </div>
              {selected.payload_summary && (
                <div>
                  <span className="text-gray-500 text-[10px] uppercase tracking-wider">Payload Summary</span>
                  <p className="text-gray-300 mt-1 bg-[#080c14] rounded p-2">{selected.payload_summary}</p>
                </div>
              )}
              <div>
                <span className="text-gray-500 text-[10px] uppercase tracking-wider">Resolution Notes</span>
                <Textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="Add notes..."
                  className="mt-1 bg-[#080c14] border-white/10 text-white text-xs min-h-[60px]"
                />
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <Button size="sm" className="bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30 text-xs" onClick={() => handleStatusChange("reviewing")}>Mark Reviewing</Button>
                <Button size="sm" className="bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 text-xs" onClick={() => handleStatusChange("resolved")}>Mark Resolved</Button>
                <Button size="sm" className="bg-gray-500/20 text-gray-400 hover:bg-gray-500/30 text-xs" onClick={() => handleStatusChange("ignored")}>Ignore</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function DetailField({ label, value }) {
  return (
    <div>
      <span className="text-gray-500 text-[10px] uppercase tracking-wider">{label}</span>
      <p className="text-gray-200 mt-0.5">{value}</p>
    </div>
  );
}