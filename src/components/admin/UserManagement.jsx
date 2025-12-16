import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  Search, User, Mail, Calendar, Star, Edit, X, Save, Loader2,
  ChevronRight, Clock, Folder, CheckSquare, Bug, Map, FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import toast from "react-hot-toast";

export function UserManagement() {
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editForm, setEditForm] = useState({ full_name: "", membership: "" });
  const queryClient = useQueryClient();

  // Fetch all users
  const { data: users = [], isLoading } = useQuery({
    queryKey: ['admin-users'],
    queryFn: () => base44.entities.User.list('-created_date', 100),
  });

  // Fetch user's projects
  const { data: userProjects = [] } = useQuery({
    queryKey: ['admin-user-projects', selectedUser?.id],
    queryFn: () => base44.entities.Project.filter({ created_by: selectedUser?.email }, '-created_date', 20),
    enabled: !!selectedUser?.email,
  });

  // Fetch user's tasks
  const { data: userTasks = [] } = useQuery({
    queryKey: ['admin-user-tasks', selectedUser?.id],
    queryFn: () => base44.entities.Task.filter({ created_by: selectedUser?.email }, '-created_date', 20),
    enabled: !!selectedUser?.email,
  });

  // Fetch user's code review runs
  const { data: userReviews = [] } = useQuery({
    queryKey: ['admin-user-reviews', selectedUser?.id],
    queryFn: () => base44.entities.CodeReviewRun.filter({ triggered_by: selectedUser?.email }, '-created_date', 20),
    enabled: !!selectedUser?.email,
  });

  // Update user mutation
  const updateUserMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.User.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-users']);
      toast.success('User updated successfully');
      setEditDialogOpen(false);
    },
    onError: () => {
      toast.error('Failed to update user');
    }
  });

  const filteredUsers = users.filter(user => 
    user.email?.toLowerCase().includes(search.toLowerCase()) ||
    user.full_name?.toLowerCase().includes(search.toLowerCase())
  );

  const handleEditUser = (user) => {
    setEditForm({
      full_name: user.full_name || "",
      membership: user.membership || "free"
    });
    setSelectedUser(user);
    setEditDialogOpen(true);
  };

  const handleSaveUser = () => {
    if (!selectedUser) return;
    updateUserMutation.mutate({
      id: selectedUser.id,
      data: editForm
    });
  };

  const handleViewActivity = (user) => {
    setSelectedUser(user);
  };

  const membershipColors = {
    free: 'bg-gray-600/20 text-gray-400 border-gray-500/30',
    pro: 'bg-purple-600/20 text-purple-400 border-purple-500/30',
    lifetime: 'bg-amber-600/20 text-amber-400 border-amber-500/30'
  };

  // Combine activities
  const activities = [
    ...userProjects.map(p => ({ type: 'project', data: p, date: p.created_date, icon: Folder, color: 'text-blue-400' })),
    ...userTasks.map(t => ({ type: 'task', data: t, date: t.created_date, icon: CheckSquare, color: 'text-green-400' })),
    ...userReviews.map(r => ({ type: 'review', data: r, date: r.created_date, icon: Bug, color: 'text-red-400' })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 30);

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users by name or email..."
          className="pl-12 h-12 bg-[#161b22] border-gray-800 text-white placeholder-gray-500 rounded-xl"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Users List */}
        <Card className="bg-[#161b22] border-gray-800">
          <CardContent className="p-0">
            <div className="p-4 border-b border-gray-800">
              <h3 className="font-semibold text-white flex items-center gap-2">
                <User className="w-5 h-5 text-red-400" />
                Users ({filteredUsers.length})
              </h3>
            </div>
            <ScrollArea className="h-[500px]">
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
                </div>
              ) : filteredUsers.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  No users found
                </div>
              ) : (
                <div className="divide-y divide-gray-800">
                  {filteredUsers.map((user) => (
                    <div
                      key={user.id}
                      className={`p-4 hover:bg-white/5 cursor-pointer transition-colors ${
                        selectedUser?.id === user.id ? 'bg-white/5' : ''
                      }`}
                      onClick={() => handleViewActivity(user)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center text-white font-semibold">
                            {user.full_name?.charAt(0) || user.email?.charAt(0) || '?'}
                          </div>
                          <div>
                            <p className="font-medium text-white">{user.full_name || 'No name'}</p>
                            <p className="text-sm text-gray-400">{user.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs px-2 py-1 rounded-full border ${membershipColors[user.membership] || membershipColors.free}`}>
                            {user.membership || 'free'}
                          </span>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEditUser(user);
                            }}
                            className="h-8 w-8 p-0 text-gray-400 hover:text-white hover:bg-white/10"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <ChevronRight className="w-4 h-4 text-gray-600" />
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          Joined {new Date(user.created_date).toLocaleDateString()}
                        </span>
                        {user.role === 'admin' && (
                          <span className="text-red-400 font-medium">Admin</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Activity Panel */}
        <Card className="bg-[#161b22] border-gray-800">
          <CardContent className="p-0">
            <div className="p-4 border-b border-gray-800">
              <h3 className="font-semibold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-red-400" />
                {selectedUser ? `Activity - ${selectedUser.full_name || selectedUser.email}` : 'Select a user'}
              </h3>
            </div>
            <ScrollArea className="h-[500px]">
              {!selectedUser ? (
                <div className="flex flex-col items-center justify-center py-16 text-gray-500">
                  <User className="w-12 h-12 mb-3 opacity-50" />
                  <p>Select a user to view their activity</p>
                </div>
              ) : activities.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-gray-500">
                  <FileText className="w-12 h-12 mb-3 opacity-50" />
                  <p>No activity found for this user</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-800">
                  {activities.map((activity, idx) => (
                    <div key={idx} className="p-4 hover:bg-white/5">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg bg-gray-800 ${activity.color}`}>
                          <activity.icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-white truncate">
                            {activity.type === 'project' && `Created project: ${activity.data.name}`}
                            {activity.type === 'task' && `Created task: ${activity.data.title}`}
                            {activity.type === 'review' && `Ran code review (${activity.data.status})`}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(activity.date).toLocaleString()}
                          </p>
                          {activity.type === 'project' && activity.data.stage && (
                            <span className="text-xs text-gray-400 mt-1 inline-block">
                              Stage: {activity.data.stage}
                            </span>
                          )}
                          {activity.type === 'task' && activity.data.status && (
                            <span className="text-xs text-gray-400 mt-1 inline-block">
                              Status: {activity.data.status}
                            </span>
                          )}
                          {activity.type === 'review' && activity.data.total_issues !== undefined && (
                            <span className="text-xs text-gray-400 mt-1 inline-block">
                              Issues found: {activity.data.total_issues}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Edit User Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="bg-[#161b22] border-gray-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2">
              <Edit className="w-5 h-5 text-red-400" />
              Edit User
            </DialogTitle>
          </DialogHeader>
          
          {selectedUser && (
            <div className="space-y-4 mt-4">
              {/* User Info Header */}
              <div className="flex items-center gap-3 p-3 bg-[#0d1117] rounded-lg">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center text-white font-semibold text-lg">
                  {selectedUser.full_name?.charAt(0) || selectedUser.email?.charAt(0) || '?'}
                </div>
                <div>
                  <p className="font-medium text-white">{selectedUser.email}</p>
                  <p className="text-sm text-gray-400">ID: {selectedUser.id}</p>
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="text-sm font-medium text-gray-300 mb-2 block">Full Name</label>
                <Input
                  value={editForm.full_name}
                  onChange={(e) => setEditForm({ ...editForm, full_name: e.target.value })}
                  placeholder="User's full name"
                  className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 h-11"
                />
              </div>

              {/* Membership Level */}
              <div>
                <label className="text-sm font-medium text-gray-300 mb-2 block">Membership Level</label>
                <Select
                  value={editForm.membership || 'free'}
                  onValueChange={(value) => setEditForm({ ...editForm, membership: value })}
                >
                  <SelectTrigger className="bg-[#0d1117] border-gray-700 text-white h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#161b22] border-gray-700">
                    <SelectItem value="free" className="text-white">Free</SelectItem>
                    <SelectItem value="pro" className="text-white">Pro ($10/month)</SelectItem>
                    <SelectItem value="lifetime" className="text-white">Lifetime ($120)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* User Stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-[#0d1117] rounded-lg text-center">
                  <Folder className="w-5 h-5 text-blue-400 mx-auto mb-1" />
                  <p className="text-lg font-bold text-white">{userProjects.length}</p>
                  <p className="text-xs text-gray-400">Projects</p>
                </div>
                <div className="p-3 bg-[#0d1117] rounded-lg text-center">
                  <CheckSquare className="w-5 h-5 text-green-400 mx-auto mb-1" />
                  <p className="text-lg font-bold text-white">{userTasks.length}</p>
                  <p className="text-xs text-gray-400">Tasks</p>
                </div>
                <div className="p-3 bg-[#0d1117] rounded-lg text-center">
                  <Bug className="w-5 h-5 text-red-400 mx-auto mb-1" />
                  <p className="text-lg font-bold text-white">{userReviews.length}</p>
                  <p className="text-xs text-gray-400">Reviews</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-800">
                <Button
                  variant="outline"
                  onClick={() => setEditDialogOpen(false)}
                  className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveUser}
                  disabled={updateUserMutation.isPending}
                  className="bg-red-600 hover:bg-red-700"
                >
                  {updateUserMutation.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : (
                    <Save className="w-4 h-4 mr-2" />
                  )}
                  Save Changes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}