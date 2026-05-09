import React from 'react';
import { Button } from "@/components/ui/button";
import { CheckSquare, Zap, ArrowRight, Kanban, Users, Calendar, Bell } from "lucide-react";
import NoIndex from "@/components/seo/NoIndex";

const features = [
  { icon: <Kanban className="w-6 h-6" />, title: 'Kanban Boards', description: 'Visualize your workflow with drag-and-drop boards' },
  { icon: <Users className="w-6 h-6" />, title: 'Team Collaboration', description: 'Assign tasks and work together seamlessly' },
  { icon: <Calendar className="w-6 h-6" />, title: 'Due Dates', description: 'Set deadlines and never miss a milestone' },
  { icon: <Bell className="w-6 h-6" />, title: 'Notifications', description: 'Stay updated on task changes and mentions' },
];

export default function Tasks() {
  return (
    <div className="bg-[#0a0e17] min-h-screen">
      <NoIndex />
      {/* Hero */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px]"></div>

        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 text-sm text-red-300 mb-6">
              <CheckSquare className="w-4 h-4" />
              Pro Tool
            </div>

            <div className="text-6xl mb-6">📋</div>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
              <span className="bg-gradient-to-r from-red-400 to-rose-400 bg-clip-text text-transparent">Tasks</span>
            </h1>
            <p className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto">
              Manage your projects and tasks with powerful project management tools designed for developers.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold">
                <Zap className="w-5 h-5 mr-2" />
                Open Tasks
              </Button>
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800/50 px-8 py-6 text-lg">
                View Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-[#0f1923]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Task Features</h2>
            <p className="text-gray-400 text-lg">Everything you need to stay organized</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="bg-[#1a2332] border border-gray-800 rounded-xl p-6 hover:border-red-500/50 transition-all">
                <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center text-red-400 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Board */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-3 gap-4">
              {['To Do', 'In Progress', 'Done'].map((column, colIndex) => (
                <div key={colIndex} className="bg-[#1a2332] border border-gray-800 rounded-xl p-4">
                  <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                    {column}
                    <span className="text-gray-500 text-sm">({3 - colIndex})</span>
                  </h3>
                  <div className="space-y-3">
                    {[1, 2, 3].slice(0, 3 - colIndex).map((task) => (
                      <div key={task} className="bg-[#0a0e17] border border-gray-700 rounded-lg p-3">
                        <div className="text-white text-sm mb-2">Sample Task {task}</div>
                        <div className="flex items-center gap-2">
                          <span className="bg-red-500/20 text-red-400 text-xs px-2 py-0.5 rounded">Feature</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-red-900/20 to-rose-900/20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Get Organized Today</h2>
          <p className="text-gray-400 text-lg mb-8">Get full access with a Pro membership</p>
          <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold">
            Start Pro - $5/mo
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}