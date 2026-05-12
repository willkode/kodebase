import React, { useState } from "react";
import { Shield, Activity, Users, Server, FileText, Copy, Check } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import SEO from "@/components/SEO";
import ConsoleDashboard from "@/components/sentinel/ConsoleDashboard";
import ConsoleEventsFeed from "@/components/sentinel/ConsoleEventsFeed";
import ConsoleActorManagement from "@/components/sentinel/ConsoleActorManagement";
import ConsoleMonitoredApps from "@/components/sentinel/ConsoleMonitoredApps";
import ConsoleActivityLog from "@/components/sentinel/ConsoleActivityLog";
import SentinelConsolePromptBlock from "@/components/sentinel/SentinelConsolePromptBlock";
import SentinelPromptBlock from "@/components/sentinel/SentinelPromptBlock";
import SentinelAnalystLauncher from "@/components/agents/launchers/SentinelAnalystLauncher";

export default function SentinelConsole() {
  const [tab, setTab] = useState("dashboard");

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white" style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}>
      <link href="https://fonts.googleapis.com/css2?family=Saira+Semi+Condensed:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      <SEO pageName="SentinelConsole" title="Sentinel Console — Security Monitoring Dashboard" noindex />

      {/* Header */}
      <div className="border-b border-white/5 bg-[#0c1120]">
        <div className="container mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <Shield className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h1 className="text-xl font-black uppercase text-white">Sentinel Console</h1>
                <p className="text-xs text-gray-500">Security Monitoring Dashboard</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="container mx-auto px-4 sm:px-6 py-6">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="bg-[#0f1524] border border-white/5 p-1 mb-6 flex-wrap h-auto gap-1">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-red-500/20 data-[state=active]:text-red-400 text-gray-400 text-xs gap-1.5">
              <Shield className="w-3.5 h-3.5" /> Dashboard
            </TabsTrigger>
            <TabsTrigger value="events" className="data-[state=active]:bg-red-500/20 data-[state=active]:text-red-400 text-gray-400 text-xs gap-1.5">
              <Activity className="w-3.5 h-3.5" /> Events
            </TabsTrigger>
            <TabsTrigger value="actors" className="data-[state=active]:bg-red-500/20 data-[state=active]:text-red-400 text-gray-400 text-xs gap-1.5">
              <Users className="w-3.5 h-3.5" /> Actors
            </TabsTrigger>
            <TabsTrigger value="apps" className="data-[state=active]:bg-red-500/20 data-[state=active]:text-red-400 text-gray-400 text-xs gap-1.5">
              <Server className="w-3.5 h-3.5" /> Apps
            </TabsTrigger>
            <TabsTrigger value="activity" className="data-[state=active]:bg-red-500/20 data-[state=active]:text-red-400 text-gray-400 text-xs gap-1.5">
              <FileText className="w-3.5 h-3.5" /> Activity Log
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard"><ConsoleDashboard onNavigate={setTab} /></TabsContent>
          <TabsContent value="events"><ConsoleEventsFeed /></TabsContent>
          <TabsContent value="actors"><ConsoleActorManagement /></TabsContent>
          <TabsContent value="apps"><ConsoleMonitoredApps /></TabsContent>
          <TabsContent value="activity"><ConsoleActivityLog /></TabsContent>
        </Tabs>

        {/* Prompts Section */}
        <div className="mt-12 border-t border-white/5 pt-12">
          <h2 className="text-xl font-black uppercase text-center mb-2">
            <span className="text-white">Get the </span>
            <span className="text-red-500">Sentinel Prompts</span>
          </h2>
          <p className="text-gray-400 text-center text-sm mb-10 max-w-xl mx-auto">
            Two prompts to set up Sentinel: one builds the console UI, the other powers the SuperAgent that monitors your apps.
          </p>

          <div className="space-y-10">
            {/* Prompt #1 — Console */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 font-bold text-xs">1</span>
                <div>
                  <h3 className="text-white font-bold text-sm uppercase tracking-wide">Console Prompt</h3>
                  <p className="text-gray-500 text-xs">Paste into your Base44 app builder to generate the full security dashboard.</p>
                </div>
              </div>
              <SentinelConsolePromptBlock />
            </div>

            {/* Prompt #2 — SuperAgent */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 font-bold text-xs">2</span>
                <div>
                  <h3 className="text-white font-bold text-sm uppercase tracking-wide">SuperAgent Prompt</h3>
                  <p className="text-gray-500 text-xs">Paste into a Base44 Agent to power Sentinel's intrusion detection and alerting.</p>
                </div>
              </div>
              <SentinelPromptBlock />
            </div>
          </div>
        </div>
      </div>
      <SentinelAnalystLauncher />
    </div>
  );
}