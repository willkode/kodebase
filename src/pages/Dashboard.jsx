import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Plus, Folder, CheckSquare, Sparkles, ArrowRight, Rocket, Bug, 
  Map, BarChart3, Clock, Calendar, TrendingUp, Star, LogOut,
  Settings, User, ChevronRight, Shield
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import SavedAudits from "@/components/dashboard/SavedAudits";

export default function Dashboard() {
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
  });

  const { data: projects = [] } = useQuery({
    queryKey: ['projects', user?.workspace_id],
    queryFn: () => base44.entities.Project.filter({ workspace_id: user.workspace_id }, '-created_date'),
    enabled: !!user?.workspace_id,
  });

  const { data: tasks = [] } = useQuery({
    queryKey: ['recent-tasks', user?.workspace_id],
    queryFn: async () => {
      const allTasks = await base44.entities.Task.list('-updated_date', 10);
      return allTasks;
    },
    enabled: !!user?.workspace_id,
  });

  const activeTasks = tasks.filter(t => t.status === 'in_progress').length;
  const completedTasks = tasks.filter(t => t.status === 'done').length;

  const stageConfig = {
    idea: { label: 'Idea', color: 'text-amber-400', bg: 'bg-amber-500/20', icon: '💡' },
    mapped: { label: 'Mapped', color: 'text-blue-400', bg: 'bg-blue-500/20', icon: '🗺️' },
    tasks_generated: { label: 'Tasks Ready', color: 'text-cyan-400', bg: 'bg-cyan-500/20', icon: '📋' },
    in_progress: { label: 'In Progress', color: 'text-purple-400', bg: 'bg-purple-500/20', icon: '🚀' },
    launched: { label: 'Launched', color: 'text-green-400', bg: 'bg-green-500/20', icon: '🎉' },
    archived: { label: 'Archived', color: 'text-gray-400', bg: 'bg-gray-500/20', icon: '📦' },
  };

  const quickLinks = [
    { name: 'MVP Studio', icon: Rocket, href: createPageUrl('MVPVault'), gradient: 'from-purple-500 to-pink-500', description: 'Manage your MVPs' },
    { name: 'Code Review', icon: Bug, href: createPageUrl('CodeReview'), gradient: 'from-cyan-500 to-blue-500', description: 'AI code analysis' },
    { name: 'CRM', icon: User, href: '/crm', gradient: 'from-red-500 to-orange-500', description: 'Manage relationships' },
  ];

  const handleLogout = () => {
    base44.auth.logout();
  };

  if (userLoading) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-700 border-t-red-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-red-500/20 flex items-center justify-center">
            <Shield className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-3">Access Denied</h1>
          <p className="text-gray-400 mb-8">You need to be logged in to view your dashboard.</p>
          <Button
            onClick={() => base44.auth.redirectToLogin()}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 text-base font-semibold"
          >
            Sign In
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      {/* Hero Header */}
      <div className="relative overflow-hidden border-b border-gray-800/50">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-6"
          >
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xl font-bold">
                  {user?.full_name?.charAt(0) || user?.email?.charAt(0) || 'U'}
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-white">
                    Welcome back, {user?.full_name?.split(' ')[0] || 'Builder'}
                  </h1>
                  <p className="text-gray-400 text-sm">{user?.email}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {user?.role === 'admin' && (
                <Link to={createPageUrl('Admin')}>
                  <Button variant="outline" size="sm" className="border-red-500/50 text-red-400 hover:bg-red-500/10 bg-transparent">
                    <Shield className="w-4 h-4" />
                  </Button>
                </Link>
              )}
              <Link to={createPageUrl('Settings')}>
                <Button variant="outline" size="sm" className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent">
                  <Settings className="w-4 h-4" />
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleLogout}
                className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Saved RLS Audits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">KodeAudit Scans</h2>
            <Link to="/kodeaudit/tool">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                Run Audit <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
          <SavedAudits />
        </motion.div>

        {/* Stats Row */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <Card className="bg-[#161b22] border-gray-800">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <Folder className="w-5 h-5 text-purple-400" />
                </div>
              </div>
              <div className="text-3xl font-bold text-white">{projects.length}</div>
              <div className="text-sm text-gray-400">Total Projects</div>
            </CardContent>
          </Card>

          <Card className="bg-[#161b22] border-gray-800">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Clock className="w-5 h-5 text-blue-400" />
                </div>
              </div>
              <div className="text-3xl font-bold text-white">{activeTasks}</div>
              <div className="text-sm text-gray-400">Active Tasks</div>
            </CardContent>
          </Card>

          <Card className="bg-[#161b22] border-gray-800">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 bg-green-500/20 rounded-lg">
                  <CheckSquare className="w-5 h-5 text-green-400" />
                </div>
              </div>
              <div className="text-3xl font-bold text-white">{completedTasks}</div>
              <div className="text-sm text-gray-400">Completed</div>
            </CardContent>
          </Card>

          <Card className="bg-[#161b22] border-gray-800">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 bg-amber-500/20 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <div className="text-3xl font-bold text-white">
                {projects.filter(p => p.stage === 'in_progress').length}
              </div>
              <div className="text-sm text-gray-400">In Progress</div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Links */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-lg font-semibold text-white mb-4">Quick Access</h2>
          <div className="grid grid-cols-2 gap-4">
            {quickLinks.map((link, idx) => (
              <Link key={idx} to={link.href}>
                <Card className="bg-[#161b22] border-gray-800 hover:border-gray-700 transition-all group cursor-pointer h-full">
                  <CardContent className="p-5">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${link.gradient} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                      <link.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-medium text-white">{link.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">{link.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Projects Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white">Recent Projects</h2>
              <div className="flex items-center gap-2">
                <Link to={createPageUrl('MVPVault')}>
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-sm">
                    <Plus className="w-4 h-4 mr-1" />
                    Add New Project
                  </Button>
                </Link>
                <Link to={createPageUrl('MVPVault')}>
                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                    View All <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </div>

            {projects.length === 0 ? (
              <Card className="bg-[#161b22] border-gray-800 border-dashed">
                <CardContent className="p-12 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                    <Rocket className="w-8 h-8 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Start Your First Project</h3>
                  <p className="text-gray-400 mb-6 max-w-sm mx-auto">Create your first MVP and start building your next big idea</p>
                  <Link to={createPageUrl('MVPWizard')}>
                    <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                      <Sparkles className="w-4 h-4 mr-2" />
                      Create MVP
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {projects.slice(0, 5).map((project, idx) => {
                  const stage = stageConfig[project.stage] || stageConfig.idea;
                  return (
                    <Link key={project.id} to={createPageUrl('ProjectOverview') + `?id=${project.id}`}>
                      <Card className="bg-[#161b22] border-gray-800 hover:border-purple-500/50 transition-all group cursor-pointer">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className={`w-10 h-10 rounded-lg ${stage.bg} flex items-center justify-center text-lg`}>
                                {stage.icon}
                              </div>
                              <div>
                                <h3 className="font-medium text-white group-hover:text-purple-400 transition-colors">
                                  {project.name}
                                </h3>
                                <p className="text-xs text-gray-500 line-clamp-1 max-w-md">
                                  {project.description || 'No description'}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className={`text-xs px-2.5 py-1 rounded-full ${stage.bg} ${stage.color}`}>
                                {stage.label}
                              </span>
                              <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Recent Tasks Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white">Recent Tasks</h2>
            </div>

            <Card className="bg-[#161b22] border-gray-800">
              <CardContent className="p-4">
                {tasks.length === 0 ? (
                  <div className="text-center py-8">
                    <CheckSquare className="w-10 h-10 text-gray-600 mx-auto mb-3" />
                    <p className="text-gray-500 text-sm">No tasks yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {tasks.slice(0, 6).map((task) => (
                      <Link key={task.id} to={createPageUrl('TaskBoard') + `?projectId=${task.project_id}`}>
                        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
                          <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                            task.status === 'done' ? 'bg-green-400' :
                            task.status === 'in_progress' ? 'bg-blue-400' :
                            task.status === 'blocked' ? 'bg-red-400' :
                            'bg-gray-500'
                          }`} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-white truncate">{task.title}</p>
                            <p className="text-xs text-gray-500">{task.category}</p>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded ${
                            task.status === 'done' ? 'bg-green-500/20 text-green-400' :
                            task.status === 'in_progress' ? 'bg-blue-500/20 text-blue-400' :
                            task.status === 'blocked' ? 'bg-red-500/20 text-red-400' :
                            'bg-gray-700 text-gray-400'
                          }`}>
                            {task.status?.replace('_', ' ')}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>


          </motion.div>
        </div>


      </div>
    </div>
  );
}