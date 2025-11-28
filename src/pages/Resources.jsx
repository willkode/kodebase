import React from 'react';
import { Button } from "@/components/ui/button";
import { BookOpen, Zap, ArrowRight, FileText, Video, MessageSquare, Download } from "lucide-react";

const resources = [
  { icon: <FileText className="w-8 h-8" />, title: 'Documentation', description: 'Comprehensive guides for all tools', count: '50+ Docs' },
  { icon: <Video className="w-8 h-8" />, title: 'Video Tutorials', description: 'Step-by-step video walkthroughs', count: '30+ Videos' },
  { icon: <MessageSquare className="w-8 h-8" />, title: 'Community Forum', description: 'Get help from the community', count: '2K+ Members' },
  { icon: <Download className="w-8 h-8" />, title: 'Templates', description: 'Ready-to-use project templates', count: '100+ Templates' },
];

const guides = [
  { title: 'Getting Started with KodeBase', category: 'Basics', time: '5 min read' },
  { title: 'Mastering the Prompt Engine', category: 'Prompts', time: '10 min read' },
  { title: 'Building Your First MVP', category: 'Projects', time: '15 min read' },
  { title: 'AI-Powered UI Design', category: 'Design', time: '8 min read' },
];

export default function Resources() {
  return (
    <div className="bg-[#0a0e17] min-h-screen">
      {/* Hero */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px]"></div>

        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 text-sm text-red-300 mb-6">
              <BookOpen className="w-4 h-4" />
              Resource Center
            </div>

            <div className="text-6xl mb-6">📖</div>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
              <span className="bg-gradient-to-r from-red-400 to-rose-400 bg-clip-text text-transparent">Resources</span>
            </h1>
            <p className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto">
              Documentation, guides, tutorials, and everything you need to master KodeBase.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold">
                <Zap className="w-5 h-5 mr-2" />
                Browse Resources
              </Button>
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800/50 px-8 py-6 text-lg">
                Watch Tutorials
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Resource Types */}
      <section className="py-20 bg-[#0f1923]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {resources.map((resource, index) => (
              <div key={index} className="bg-[#1a2332] border border-gray-800 rounded-xl p-6 hover:border-red-500/50 transition-all text-center">
                <div className="w-16 h-16 bg-red-500/20 rounded-xl flex items-center justify-center text-red-400 mx-auto mb-4">
                  {resource.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{resource.title}</h3>
                <p className="text-gray-500 text-sm mb-3">{resource.description}</p>
                <span className="text-red-400 text-sm font-medium">{resource.count}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Guides */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Featured Guides</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {guides.map((guide, index) => (
              <div key={index} className="bg-[#1a2332] border border-gray-800 rounded-xl p-6 hover:border-red-500/50 transition-all cursor-pointer group">
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-red-400 transition-colors">
                  {guide.title}
                </h3>
                <div className="flex items-center gap-3 text-sm">
                  <span className="bg-red-500/20 text-red-400 px-2 py-1 rounded">{guide.category}</span>
                  <span className="text-gray-500">{guide.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-red-900/20 to-rose-900/20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Need More Help?</h2>
          <p className="text-gray-400 text-lg mb-8">Join our community for priority support</p>
          <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold">
            Start Pro - $5/mo
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}