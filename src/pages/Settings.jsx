import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Settings as SettingsIcon, User, CreditCard, Star, Check, Loader2, LogOut, Bell, Link2, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

export default function Settings() {
  const [fullName, setFullName] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [socialLinks, setSocialLinks] = useState({
    twitter: '',
    github: '',
    linkedin: '',
    youtube: ''
  });
  const [notifications, setNotifications] = useState({
    event_reminders: true,
    day_before: true,
    hour_before: true,
    marketing_emails: false
  });
  const queryClient = useQueryClient();

  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
    onSuccess: (data) => {
      if (data?.full_name) setFullName(data.full_name);
    }
  });

  // Set user data when loaded
  React.useEffect(() => {
    if (user) {
      if (user.full_name && !fullName) setFullName(user.full_name);
      if (user.avatar_url) setAvatarUrl(user.avatar_url);
      if (user.social_links) setSocialLinks({ ...socialLinks, ...user.social_links });
      if (user.notification_preferences) setNotifications({ ...notifications, ...user.notification_preferences });
    }
  }, [user]);

  const updateUserMutation = useMutation({
    mutationFn: (data) => base44.auth.updateMe(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['user']);
      toast.success('Profile updated');
      setIsEditing(false);
    },
    onError: () => {
      toast.error('Failed to update profile');
    }
  });

  const handleSaveProfile = () => {
    if (!fullName.trim()) {
      toast.error('Name cannot be empty');
      return;
    }
    updateUserMutation.mutate({ 
      full_name: fullName,
      avatar_url: avatarUrl || null
    });
  };

  const handleSaveNotifications = () => {
    updateUserMutation.mutate({ notification_preferences: notifications });
  };

  const handleSaveSocialLinks = () => {
    updateUserMutation.mutate({ social_links: socialLinks });
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      setAvatarUrl(file_url);
      setIsEditing(true);
      toast.success('Avatar uploaded');
    } catch (error) {
      toast.error('Failed to upload avatar');
    }
  };

  const handleLogout = () => {
    base44.auth.logout();
  };

  const hasProAccess = user?.membership === 'pro' || user?.membership === 'lifetime';

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: ['Access to public content', 'Community access', 'Basic tools'],
      current: !hasProAccess,
      priceId: null
    },
    {
      name: 'Pro',
      price: '$10',
      period: '/month',
      features: ['Full MVP Studio access', 'AI Code Review', 'Unlimited URL scans', 'Dev prompt generation', 'Priority support'],
      current: user?.membership === 'pro',
      priceId: 'price_1Sc7R40ksSrvWl45dTGhnnKB',
      highlight: true
    },
    {
      name: 'Lifetime',
      price: '$120',
      period: 'one-time',
      features: ['Everything in Pro', 'Lifetime access', 'All future features', 'Founding member badge'],
      current: user?.membership === 'lifetime',
      priceId: 'price_1Sc7RI0ksSrvWl45nYZeZUPJ'
    }
  ];

  const handleSubscribe = async (priceId) => {
    if (!priceId) return;
    try {
      const response = await base44.functions.invoke('createCheckout', {
        price_id: priceId,
        user_email: user?.email
      });
      if (response.data?.url) {
        window.location.href = response.data.url;
      }
    } catch (error) {
      toast.error('Failed to start checkout');
    }
  };

  if (userLoading) {
    return (
      <div className="min-h-screen bg-[#0a0e17] text-white flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-gray-600 to-gray-700 rounded-xl">
                <SettingsIcon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Settings</h1>
                <p className="text-gray-400 mt-1">Manage your profile and subscription</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Profile Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-[#161b22] border-gray-800 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-purple-500 to-pink-500" />
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-purple-500/20 rounded-lg">
                      <User className="w-5 h-5 text-purple-400" />
                    </div>
                    <h2 className="text-lg font-semibold text-white">Profile</h2>
                  </div>

                  <div className="space-y-4">
                    {/* Avatar */}
                    <div className="flex items-center gap-4">
                      <div className="relative group">
                        {avatarUrl || user?.avatar_url ? (
                          <img 
                            src={avatarUrl || user?.avatar_url} 
                            alt="Avatar" 
                            className="w-20 h-20 rounded-xl object-cover"
                          />
                        ) : (
                          <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl font-bold text-white">
                            {user?.full_name?.charAt(0) || user?.email?.charAt(0) || 'U'}
                          </div>
                        )}
                        <label className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                          <Camera className="w-6 h-6 text-white" />
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={handleAvatarUpload}
                          />
                        </label>
                      </div>
                      <div>
                        <p className="font-medium text-white">{user?.full_name || 'No name set'}</p>
                        <p className="text-sm text-gray-400">{user?.email}</p>
                        {hasProAccess && (
                          <span className="inline-flex items-center gap-1 mt-1 text-xs px-2 py-0.5 bg-purple-500/20 text-purple-400 rounded-full border border-purple-500/30">
                            <Star className="w-3 h-3" />
                            {user?.membership === 'lifetime' ? 'Lifetime' : 'Pro'} Member
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Edit Name */}
                    <div className="pt-4 border-t border-gray-800">
                      <label className="text-sm font-medium text-gray-300 mb-2 block">Full Name</label>
                      <div className="flex gap-3">
                        <Input
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            setIsEditing(true);
                          }}
                          placeholder="Your full name"
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 h-11 flex-1"
                        />
                        <Button
                          onClick={handleSaveProfile}
                          disabled={!isEditing || updateUserMutation.isPending}
                          className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50"
                        >
                          {updateUserMutation.isPending ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            'Save'
                          )}
                        </Button>
                      </div>
                    </div>

                    {/* Email (read-only) */}
                    <div>
                      <label className="text-sm font-medium text-gray-300 mb-2 block">Email</label>
                      <Input
                        value={user?.email || ''}
                        disabled
                        className="bg-[#0d1117] border-gray-700 text-gray-400 h-11"
                      />
                      <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                    </div>

                    {/* Logout */}
                    <div className="pt-4 border-t border-gray-800">
                      <Button
                        onClick={handleLogout}
                        variant="outline"
                        className="border-red-500/50 text-red-400 hover:bg-red-500/10 bg-transparent"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Sign Out
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Notifications Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="bg-[#161b22] border-gray-800 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-yellow-500 to-orange-500" />
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-yellow-500/20 rounded-lg">
                      <Bell className="w-5 h-5 text-yellow-400" />
                    </div>
                    <h2 className="text-lg font-semibold text-white">Notification Preferences</h2>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-[#0d1117] rounded-xl border border-gray-800">
                      <div>
                        <p className="font-medium text-white">Event Reminders</p>
                        <p className="text-sm text-gray-400">Get notified about upcoming streams and events</p>
                      </div>
                      <Switch
                        checked={notifications.event_reminders}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, event_reminders: checked })}
                      />
                    </div>

                    {notifications.event_reminders && (
                      <>
                        <div className="flex items-center justify-between p-4 bg-[#0d1117] rounded-xl border border-gray-800 ml-4">
                          <div>
                            <p className="font-medium text-white">Day Before Reminder</p>
                            <p className="text-sm text-gray-400">Email reminder 24 hours before event</p>
                          </div>
                          <Switch
                            checked={notifications.day_before}
                            onCheckedChange={(checked) => setNotifications({ ...notifications, day_before: checked })}
                          />
                        </div>

                        <div className="flex items-center justify-between p-4 bg-[#0d1117] rounded-xl border border-gray-800 ml-4">
                          <div>
                            <p className="font-medium text-white">Hour Before Reminder</p>
                            <p className="text-sm text-gray-400">Email reminder 1 hour before event</p>
                          </div>
                          <Switch
                            checked={notifications.hour_before}
                            onCheckedChange={(checked) => setNotifications({ ...notifications, hour_before: checked })}
                          />
                        </div>
                      </>
                    )}

                    <div className="flex items-center justify-between p-4 bg-[#0d1117] rounded-xl border border-gray-800">
                      <div>
                        <p className="font-medium text-white">Marketing Emails</p>
                        <p className="text-sm text-gray-400">Receive updates about new features and content</p>
                      </div>
                      <Switch
                        checked={notifications.marketing_emails}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, marketing_emails: checked })}
                      />
                    </div>

                    <Button
                      onClick={handleSaveNotifications}
                      disabled={updateUserMutation.isPending}
                      className="bg-yellow-600 hover:bg-yellow-700"
                    >
                      {updateUserMutation.isPending ? (
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      ) : null}
                      Save Preferences
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Social Links Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <Card className="bg-[#161b22] border-gray-800 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-cyan-500 to-blue-500" />
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-cyan-500/20 rounded-lg">
                      <Link2 className="w-5 h-5 text-cyan-400" />
                    </div>
                    <h2 className="text-lg font-semibold text-white">Social Links</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-300 mb-2 block">Twitter / X</label>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500">@</span>
                        <Input
                          value={socialLinks.twitter}
                          onChange={(e) => setSocialLinks({ ...socialLinks, twitter: e.target.value })}
                          placeholder="username"
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 h-11"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-300 mb-2 block">GitHub</label>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500">github.com/</span>
                        <Input
                          value={socialLinks.github}
                          onChange={(e) => setSocialLinks({ ...socialLinks, github: e.target.value })}
                          placeholder="username"
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 h-11"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-300 mb-2 block">LinkedIn</label>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500">linkedin.com/in/</span>
                        <Input
                          value={socialLinks.linkedin}
                          onChange={(e) => setSocialLinks({ ...socialLinks, linkedin: e.target.value })}
                          placeholder="username"
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 h-11"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-300 mb-2 block">YouTube</label>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500">youtube.com/@</span>
                        <Input
                          value={socialLinks.youtube}
                          onChange={(e) => setSocialLinks({ ...socialLinks, youtube: e.target.value })}
                          placeholder="channel"
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 h-11"
                        />
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={handleSaveSocialLinks}
                    disabled={updateUserMutation.isPending}
                    className="mt-4 bg-cyan-600 hover:bg-cyan-700"
                  >
                    {updateUserMutation.isPending ? (
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : null}
                    Save Social Links
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Subscription Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-[#161b22] border-gray-800 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-amber-500 to-orange-500" />
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-amber-500/20 rounded-lg">
                      <CreditCard className="w-5 h-5 text-amber-400" />
                    </div>
                    <h2 className="text-lg font-semibold text-white">Subscription</h2>
                  </div>

                  {/* Current Plan Banner */}
                  <div className="mb-6 p-4 bg-[#0d1117] rounded-xl border border-gray-800">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-400">Current Plan</p>
                        <p className="text-xl font-bold text-white capitalize">
                          {user?.membership || 'Free'}
                        </p>
                      </div>
                      {hasProAccess && (
                        <div className="px-3 py-1.5 bg-green-500/20 text-green-400 rounded-lg text-sm font-medium flex items-center gap-1.5">
                          <Check className="w-4 h-4" />
                          Active
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Plans Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {plans.map((plan, idx) => (
                      <div
                        key={plan.name}
                        className={`p-5 rounded-xl border transition-all ${
                          plan.highlight
                            ? 'border-purple-500/50 bg-purple-500/5'
                            : 'border-gray-800 bg-[#0d1117]'
                        } ${plan.current ? 'ring-2 ring-purple-500' : ''}`}
                      >
                        {plan.highlight && (
                          <span className="text-xs px-2 py-0.5 bg-purple-500 text-white rounded-full mb-3 inline-block">
                            Popular
                          </span>
                        )}
                        <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                        <div className="flex items-baseline gap-1 mt-2 mb-4">
                          <span className="text-3xl font-bold text-white">{plan.price}</span>
                          <span className="text-gray-400 text-sm">{plan.period}</span>
                        </div>
                        <ul className="space-y-2 mb-5">
                          {plan.features.map((feature, fIdx) => (
                            <li key={fIdx} className="text-sm text-gray-300 flex items-start gap-2">
                              <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                        {plan.current ? (
                          <Button
                            disabled
                            className="w-full bg-gray-700 text-gray-300 cursor-not-allowed"
                          >
                            Current Plan
                          </Button>
                        ) : plan.priceId ? (
                          <Button
                            onClick={() => handleSubscribe(plan.priceId)}
                            className={`w-full ${
                              plan.highlight
                                ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                                : 'bg-gray-700 hover:bg-gray-600 text-white'
                            }`}
                          >
                            {hasProAccess && plan.name === 'Lifetime' ? 'Upgrade to Lifetime' : `Get ${plan.name}`}
                          </Button>
                        ) : (
                          <Button
                            disabled
                            className="w-full bg-gray-800 text-gray-500 cursor-not-allowed"
                          >
                            Free Forever
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Cancel Subscription Note */}
                  {user?.membership === 'pro' && (
                    <p className="text-xs text-gray-500 mt-4 text-center">
                      To cancel your subscription, please contact support at support@kodebase.us
                    </p>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}