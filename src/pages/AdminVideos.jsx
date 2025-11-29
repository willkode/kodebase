import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { ArrowLeft, Plus } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function AdminVideos() {
  return (
    <div className="bg-[#0a0e17] min-h-screen py-12">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to={createPageUrl('Admin')} className="text-gray-400 hover:text-white">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-3xl font-bold text-white">Videos</h1>
          </div>
          <Button className="bg-red-600 hover:bg-red-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Add Video
          </Button>
        </div>

        <div className="bg-[#1a2332] rounded-xl border border-gray-800 p-12 text-center">
          <p className="text-gray-500">Video management coming soon...</p>
        </div>
      </div>
    </div>
  );
}