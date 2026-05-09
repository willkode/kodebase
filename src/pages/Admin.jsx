import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { FileText, Video, Search, Calendar, Users, ChevronDown, ChevronUp, Megaphone, BarChart3, Zap, MessageSquarePlus, ShieldCheck, Shield, Sparkles, DollarSign, BookOpen, Mail, ShoppingCart, Trophy, Activity } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { UserManagement } from "@/components/admin/UserManagement";
import BypassCodeManager from "@/components/admin/BypassCodeManager";
import NoIndex from "@/components/seo/NoIndex";

const menuItems = [
  { name: 'Blog Posts', icon: FileText, page: 'AdminBlogPosts' },
  { name: 'Videos', icon: Video, page: 'AdminVideos' },
  { name: 'Events', icon: Calendar, page: 'AdminEvents' },
  { name: 'SEO Settings', icon: Search, page: 'AdminSEO' },
  { name: 'Marketing Hub', icon: Megaphone, page: 'AdminMarketing' },
  { name: 'CRM', icon: BarChart3, href: '/crm' },
  { name: 'Opportunities', icon: Zap, href: '/opportunities' },
  { name: 'Feedback', icon: MessageSquarePlus, href: '/admin/feedback' },
  { name: 'Affiliates', icon: DollarSign, href: '/admin/affiliates' },
  { name: 'Knowledge Base', icon: BookOpen, href: '/admin/knowledge-base' },
  { name: 'Newsletter', icon: Mail, href: '/admin/newsletter' },
  { name: 'Newsletter Popup', icon: Mail, href: '/admin/newsletter-popup-preview' },
  { name: 'Abandoned Carts', icon: ShoppingCart, href: '/admin/abandoned-carts' },
  { name: 'Contest Submissions', icon: Trophy, href: '/admin/contest-submissions' },
  { name: 'Conversion Intelligence', icon: Activity, href: '/admin/conversion-intelligence' },
];

export default function Admin() {
  const [showUserManagement, setShowUserManagement] = useState(true);
  const [showBypassCodes, setShowBypassCodes] = useState(false);

  const { data: allAudits = [] } = useQuery({
    queryKey: ['admin-all-audits'],
    queryFn: () => base44.entities.RLSAuditResult.list('-created_date', 500),
  });

  const totalAudits = allAudits.length;
  const totalPromptsGenerated = allAudits.filter(a => a.code_review_data && a.code_review_data.length > 2).length;

  return (
    <div className="bg-[#0a0e17] min-h-screen py-12">
      <NoIndex />
      <div className="container mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-1.5">
              <Shield className="w-4 h-4 text-red-400" />
              <span className="text-sm text-red-300 font-medium">{totalAudits} Audits</span>
            </div>
            <div className="flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 rounded-lg px-3 py-1.5">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-300 font-medium">{totalPromptsGenerated} Code Reviews</span>
            </div>
          </div>
        </div>
        
        {/* Quick Links */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {menuItems.map((item) => (
            <Link 
              key={item.name}
              to={item.href || createPageUrl(item.page)}
              className="bg-[#161b22] border border-gray-800 rounded-xl p-4 hover:border-red-500/50 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center group-hover:bg-red-500/30 transition-colors">
                  <item.icon className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">{item.name}</h3>
                  <p className="text-gray-500 text-xs">Manage {item.name.toLowerCase()}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* User Management Section */}
        <div className="bg-[#161b22] border border-gray-800 rounded-xl overflow-hidden">
          <button
            onClick={() => setShowUserManagement(!showUserManagement)}
            className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-red-400" />
              </div>
              <div className="text-left">
                <h2 className="text-lg font-semibold text-white">User Management</h2>
                <p className="text-sm text-gray-400">Manage users, subscriptions & view activity</p>
              </div>
            </div>
            {showUserManagement ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>
          
          {showUserManagement && (
            <div className="p-4 pt-0 border-t border-gray-800">
              <UserManagement />
            </div>
          )}
        </div>

        {/* Bypass Code Manager */}
        <div className="bg-[#161b22] border border-gray-800 rounded-xl overflow-hidden mt-6">
          <button
            onClick={() => setShowBypassCodes(!showBypassCodes)}
            className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-purple-400" />
              </div>
              <div className="text-left">
                <h2 className="text-lg font-semibold text-white">RLS Auditor Bypass Codes</h2>
                <p className="text-sm text-gray-400">Generate codes that bypass the $5 payment for AI fix prompts</p>
              </div>
            </div>
            {showBypassCodes ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>
          {showBypassCodes && (
            <div className="p-4 pt-0 border-t border-gray-800">
              <BypassCodeManager />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}