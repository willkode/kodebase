import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function ConsoleActorManagement() {
  return (
    <Tabs defaultValue="allowlist">
      <TabsList className="bg-[#0f1524] border border-white/5 p-1 mb-6">
        <TabsTrigger value="allowlist" className="data-[state=active]:bg-red-500/20 data-[state=active]:text-red-400 text-gray-400 text-xs">Allowlisted Actors</TabsTrigger>
        <TabsTrigger value="ignore" className="data-[state=active]:bg-red-500/20 data-[state=active]:text-red-400 text-gray-400 text-xs">Ignore Rules</TabsTrigger>
      </TabsList>
      <TabsContent value="allowlist"><AllowlistTab /></TabsContent>
      <TabsContent value="ignore"><IgnoreRulesTab /></TabsContent>
    </Tabs>
  );
}

function AllowlistTab() {
  const [newEntry, setNewEntry] = useState({ app_id: "", actor_email: "", role: "", notes: "" });
  const [showAdd, setShowAdd] = useState(false);
  const queryClient = useQueryClient();

  const { data: entries = [], isLoading } = useQuery({
    queryKey: ["security-allowlist"],
    queryFn: () => base44.entities.SecurityAllowlist.list("-created_date"),
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.SecurityAllowlist.create(data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["security-allowlist"] }); setShowAdd(false); setNewEntry({ app_id: "", actor_email: "", role: "", notes: "" }); toast.success("Actor added to allowlist"); },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.SecurityAllowlist.delete(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["security-allowlist"] }); toast.success("Entry removed"); },
  });

  if (isLoading) return <div className="flex justify-center py-12"><div className="w-6 h-6 border-2 border-gray-600 border-t-red-500 rounded-full animate-spin" /></div>;

  return (
    <div className="bg-[#0f1524] border border-white/5 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Trusted Actors</span>
        <Button size="sm" variant="ghost" className="text-red-400 hover:bg-red-500/10 text-xs gap-1" onClick={() => setShowAdd(!showAdd)}>
          <Plus className="w-3 h-3" /> Add
        </Button>
      </div>

      {showAdd && (
        <div className="p-4 border-b border-white/5 bg-[#0c1120]">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <Input placeholder="App ID" value={newEntry.app_id} onChange={e => setNewEntry({...newEntry, app_id: e.target.value})} className="bg-[#080c14] border-white/10 text-white text-xs" />
            <Input placeholder="Actor Email" value={newEntry.actor_email} onChange={e => setNewEntry({...newEntry, actor_email: e.target.value})} className="bg-[#080c14] border-white/10 text-white text-xs" />
            <Input placeholder="Role" value={newEntry.role} onChange={e => setNewEntry({...newEntry, role: e.target.value})} className="bg-[#080c14] border-white/10 text-white text-xs" />
            <Input placeholder="Notes" value={newEntry.notes} onChange={e => setNewEntry({...newEntry, notes: e.target.value})} className="bg-[#080c14] border-white/10 text-white text-xs" />
          </div>
          <Button size="sm" className="mt-2 bg-red-600 hover:bg-red-500 text-white text-xs" onClick={() => createMutation.mutate(newEntry)} disabled={!newEntry.app_id || !newEntry.actor_email}>
            Save
          </Button>
        </div>
      )}

      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-white/5">
            <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">App</th>
            <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Email</th>
            <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Role</th>
            <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Notes</th>
            <th className="px-4 py-3 text-right text-gray-500 font-medium uppercase tracking-wider"></th>
          </tr>
        </thead>
        <tbody>
          {entries.length === 0 ? (
            <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-600">No allowlisted actors yet.</td></tr>
          ) : entries.map(e => (
            <tr key={e.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
              <td className="px-4 py-3 text-gray-400">{e.app_id}</td>
              <td className="px-4 py-3 text-white">{e.actor_email}</td>
              <td className="px-4 py-3 text-gray-400">{e.role || "—"}</td>
              <td className="px-4 py-3 text-gray-500">{e.notes || "—"}</td>
              <td className="px-4 py-3 text-right">
                <button onClick={() => deleteMutation.mutate(e.id)} className="text-gray-600 hover:text-red-400 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function IgnoreRulesTab() {
  const [newRule, setNewRule] = useState({ app_id: "", rule_name: "", match_type: "entity", match_value: "", notes: "" });
  const [showAdd, setShowAdd] = useState(false);
  const queryClient = useQueryClient();

  const { data: rules = [], isLoading } = useQuery({
    queryKey: ["security-ignore-rules"],
    queryFn: () => base44.entities.SecurityIgnoreRule.list("-created_date"),
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.SecurityIgnoreRule.create(data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["security-ignore-rules"] }); setShowAdd(false); setNewRule({ app_id: "", rule_name: "", match_type: "entity", match_value: "", notes: "" }); toast.success("Rule created"); },
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, is_active }) => base44.entities.SecurityIgnoreRule.update(id, { is_active }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["security-ignore-rules"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.SecurityIgnoreRule.delete(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["security-ignore-rules"] }); toast.success("Rule deleted"); },
  });

  if (isLoading) return <div className="flex justify-center py-12"><div className="w-6 h-6 border-2 border-gray-600 border-t-red-500 rounded-full animate-spin" /></div>;

  return (
    <div className="bg-[#0f1524] border border-white/5 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Ignore Rules</span>
        <Button size="sm" variant="ghost" className="text-red-400 hover:bg-red-500/10 text-xs gap-1" onClick={() => setShowAdd(!showAdd)}>
          <Plus className="w-3 h-3" /> Add
        </Button>
      </div>

      {showAdd && (
        <div className="p-4 border-b border-white/5 bg-[#0c1120]">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            <Input placeholder="App ID" value={newRule.app_id} onChange={e => setNewRule({...newRule, app_id: e.target.value})} className="bg-[#080c14] border-white/10 text-white text-xs" />
            <Input placeholder="Rule Name" value={newRule.rule_name} onChange={e => setNewRule({...newRule, rule_name: e.target.value})} className="bg-[#080c14] border-white/10 text-white text-xs" />
            <Select value={newRule.match_type} onValueChange={v => setNewRule({...newRule, match_type: v})}>
              <SelectTrigger className="bg-[#080c14] border-white/10 text-white text-xs"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="entity">Entity</SelectItem>
                <SelectItem value="actor">Actor</SelectItem>
                <SelectItem value="pattern">Pattern</SelectItem>
                <SelectItem value="function">Function</SelectItem>
              </SelectContent>
            </Select>
            <Input placeholder="Match Value" value={newRule.match_value} onChange={e => setNewRule({...newRule, match_value: e.target.value})} className="bg-[#080c14] border-white/10 text-white text-xs" />
            <Input placeholder="Notes" value={newRule.notes} onChange={e => setNewRule({...newRule, notes: e.target.value})} className="bg-[#080c14] border-white/10 text-white text-xs" />
          </div>
          <Button size="sm" className="mt-2 bg-red-600 hover:bg-red-500 text-white text-xs" onClick={() => createMutation.mutate(newRule)} disabled={!newRule.app_id || !newRule.rule_name || !newRule.match_value}>
            Save
          </Button>
        </div>
      )}

      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-white/5">
            <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">App</th>
            <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Rule</th>
            <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Type</th>
            <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Match</th>
            <th className="px-4 py-3 text-left text-gray-500 font-medium uppercase tracking-wider">Active</th>
            <th className="px-4 py-3 text-right text-gray-500 font-medium uppercase tracking-wider"></th>
          </tr>
        </thead>
        <tbody>
          {rules.length === 0 ? (
            <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-600">No ignore rules yet.</td></tr>
          ) : rules.map(r => (
            <tr key={r.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
              <td className="px-4 py-3 text-gray-400">{r.app_id}</td>
              <td className="px-4 py-3 text-white">{r.rule_name}</td>
              <td className="px-4 py-3 text-gray-400">{r.match_type}</td>
              <td className="px-4 py-3 text-gray-400">{r.match_value}</td>
              <td className="px-4 py-3">
                <Switch checked={r.is_active !== false} onCheckedChange={val => toggleMutation.mutate({ id: r.id, is_active: val })} />
              </td>
              <td className="px-4 py-3 text-right">
                <button onClick={() => deleteMutation.mutate(r.id)} className="text-gray-600 hover:text-red-400"><Trash2 className="w-3.5 h-3.5" /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}