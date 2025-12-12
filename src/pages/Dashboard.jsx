import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Plus, Folder, CheckSquare, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Dashboard() {
  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
  });

  const { data: projects = [] } = useQuery({
    queryKey: ['projects', user?.workspace_id],
    queryFn: () => base44.entities.Project.filter({ workspace_id: user.workspace_id }),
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            VibeCoder Studio
          </h1>
          <p className="text-gray-400">Welcome back, {user?.full_name || user?.email}</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Link to={createPageUrl('Projects')}>
            <Card className="bg-gray-800/50 border-gray-700 hover:border-blue-500 transition-all cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-600/20 rounded-lg">
                    <Folder className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{projects.length}</div>
                    <div className="text-sm text-gray-400">Projects</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-600/20 rounded-lg">
                  <CheckSquare className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{tasks.length}</div>
                  <div className="text-sm text-gray-400">Recent Tasks</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Link to={createPageUrl('PromptStudio')}>
            <Card className="bg-gray-800/50 border-gray-700 hover:border-purple-500 transition-all cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-purple-600/20 rounded-lg">
                    <Sparkles className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Prompt Studio</div>
                    <div className="text-xs text-gray-400">Generate AI prompts</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Projects */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Your Projects</h2>
            <div className="flex gap-2">
              <Link to={createPageUrl('MVPWizard')}>
                <Button className="bg-purple-600 hover:bg-purple-700">
                  <Sparkles className="w-4 h-4 mr-2" />
                  MVP Wizard
                </Button>
              </Link>
              <Link to={createPageUrl('Projects')}>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="w-4 h-4 mr-2" />
                  New Project
                </Button>
              </Link>
            </div>
          </div>

          {projects.length === 0 ? (
            <Card className="bg-gray-800/50 border-gray-700 border-dashed">
              <CardContent className="p-12 text-center">
                <Folder className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No projects yet</h3>
                <p className="text-gray-400 mb-4">Create your first project to get started</p>
                <Link to={createPageUrl('Projects')}>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Project
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.slice(0, 6).map((project) => (
                <Link key={project.id} to={createPageUrl('ProjectOverview') + `?id=${project.id}`}>
                  <Card className="bg-gray-800/50 border-gray-700 hover:border-blue-500 transition-all cursor-pointer h-full">
                    <CardHeader>
                      <CardTitle className="text-lg">{project.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                        {project.description || 'No description'}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs px-2 py-1 bg-blue-600/20 text-blue-400 rounded">
                          {project.status}
                        </span>
                        <ArrowRight className="w-4 h-4 text-gray-500" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Recent Tasks */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Recent Tasks</h2>
          {tasks.length === 0 ? (
            <Card className="bg-gray-800/50 border-gray-700">
              <CardContent className="p-8 text-center">
                <p className="text-gray-400">No recent tasks</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-2">
              {tasks.map((task) => (
                <Card key={task.id} className="bg-gray-800/50 border-gray-700 hover:border-blue-500 transition-all">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          task.status === 'done' ? 'bg-green-400' :
                          task.status === 'in_progress' ? 'bg-blue-400' :
                          task.status === 'blocked' ? 'bg-red-400' :
                          'bg-gray-400'
                        }`} />
                        <div>
                          <div className="font-medium">{task.title}</div>
                          <div className="text-xs text-gray-400">{task.category} · {task.complexity}</div>
                        </div>
                      </div>
                      <span className="text-xs px-2 py-1 bg-gray-700 rounded">{task.status}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}