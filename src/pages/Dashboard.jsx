import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Shield, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import DashIdentityBar from "@/components/dashboard/DashIdentityBar";
import DashResumeCard from "@/components/dashboard/DashResumeCard";
import DashStatStrip from "@/components/dashboard/DashStatStrip";
import DashProjectsList from "@/components/dashboard/DashProjectsList";
import DashTasksList from "@/components/dashboard/DashTasksList";
import DashToolsRow from "@/components/dashboard/DashToolsRow";
import DashAdminBlock from "@/components/dashboard/DashAdminBlock";
import SavedAudits from "@/components/dashboard/SavedAudits";
import NoIndex from "@/components/seo/NoIndex";
import BuilderCopilotLauncher from "@/components/agents/launchers/BuilderCopilotLauncher";

export default function Dashboard() {
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["user"],
    queryFn: () => base44.auth.me(),
  });

  const { data: projects = [] } = useQuery({
    queryKey: ["projects", user?.workspace_id],
    queryFn: () =>
      base44.entities.Project.filter(
        { workspace_id: user.workspace_id },
        "-created_date"
      ),
    enabled: !!user?.workspace_id,
  });

  const { data: tasks = [] } = useQuery({
    queryKey: ["recent-tasks", user?.workspace_id],
    queryFn: async () => {
      const allTasks = await base44.entities.Task.list("-updated_date", 10);
      return allTasks;
    },
    enabled: !!user?.workspace_id,
  });

  const activeTasks = tasks.filter((t) => t.status === "in_progress").length;
  const completedTasks = tasks.filter((t) => t.status === "done").length;
  const inProgressProjects = projects.filter(
    (p) => p.stage === "in_progress"
  ).length;

  const handleLogout = () => {
    base44.auth.logout();
  };

  // Loading state
  if (userLoading) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-700 border-t-red-500 rounded-full animate-spin" />
      </div>
    );
  }

  // Auth gate
  if (!user) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-red-500/15 border border-red-500/30 flex items-center justify-center">
            <Shield className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="font-h2v2 text-2xl font-bold text-white mb-3">
            Access Denied
          </h1>
          <p className="text-gray-400 mb-8">
            You need to be logged in to view your dashboard.
          </p>
          <Button
            onClick={() => base44.auth.redirectToLogin()}
            className="bg-red-600 hover:bg-red-500 text-white px-8 py-3 text-base font-semibold"
          >
            Sign In
          </Button>
        </div>
      </div>
    );
  }

  const isAdmin = user.role === "admin";

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <NoIndex />
      {/* 1. Compact identity bar */}
      <DashIdentityBar user={user} onLogout={handleLogout} />

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* 2. Resume / hero action */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <DashResumeCard projects={projects} />
        </motion.div>

        {/* 3. Stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.05, ease: "easeOut" }}
        >
          <DashStatStrip
            totalProjects={projects.length}
            activeTasks={activeTasks}
            completedTasks={completedTasks}
            inProgressProjects={inProgressProjects}
          />
        </motion.div>

        {/* 4. Tools row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.1, ease: "easeOut" }}
        >
          <DashToolsRow />
        </motion.div>

        {/* 5. Projects + Tasks two-column */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.15, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <div className="lg:col-span-2">
            <DashProjectsList projects={projects} />
          </div>
          <div>
            <DashTasksList tasks={tasks} />
          </div>
        </motion.div>

        {/* 6. KodeAudit Scans */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.2, ease: "easeOut" }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-h2v2 text-lg font-bold text-white">
              KodeAudit Scans
            </h2>
            <Link to="/kodeaudit/tool">
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white hover:bg-white/5 text-xs"
              >
                Run Audit
                <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
              </Button>
            </Link>
          </div>
          <SavedAudits />
        </motion.section>

        {/* 7. Admin-only section */}
        {isAdmin && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.25, ease: "easeOut" }}
            className="pt-4 border-t border-gray-800/50"
          >
            <DashAdminBlock />
          </motion.div>
        )}
      </div>
      <BuilderCopilotLauncher />
    </div>
  );
}