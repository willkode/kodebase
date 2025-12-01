import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { FileText, Video, Settings, Plus, Search, Calendar } from 'lucide-react';
import { Button } from "@/components/ui/button";

const menuItems = [
  { name: 'Blog Posts', icon: FileText, page: 'AdminBlogPosts' },
  { name: 'Videos', icon: Video, page: 'AdminVideos' },
  { name: 'Events', icon: Calendar, page: 'AdminEvents' },
  { name: 'SEO Settings', icon: Search, page: 'AdminSEO' },
];

export default function Admin() {
  return (
    <div className="bg-[#0a0e17] min-h-screen py-12">
      <div className="container mx-auto px-6">
        <h1 className="text-3xl font-bold text-white mb-8">Admin Dashboard</h1>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item) => (
            <Link 
              key={item.name}
              to={createPageUrl(item.page)}
              className="bg-[#1a2332] border border-gray-800 rounded-xl p-6 hover:border-red-500/50 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center group-hover:bg-red-500/30 transition-colors">
                  <item.icon className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg">{item.name}</h3>
                  <p className="text-gray-500 text-sm">Manage {item.name.toLowerCase()}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}