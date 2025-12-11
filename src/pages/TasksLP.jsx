import React from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  Check,
  Users,
  Layout as LayoutIcon,
  Zap,
  GitBranch
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function TasksLP() {
  const navigate = useNavigate();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const benefits = [
    {
      icon: LayoutIcon,
      title: "Multiple Views",
      description: "Switch between List, Board, Calendar, and Timeline views to match your workflow."
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Assign tasks, add comments, and track progress with your entire team."
    },
    {
      icon: GitBranch,
      title: "Dependencies & Subtasks",
      description: "Break down complex projects with subtasks and manage dependencies effectively."
    },
    {
      icon: Zap,
      title: "Powerful Automation",
      description: "Automate repetitive workflows with custom rules and integrations."
    }
  ];

  const features = [
    "Projects, sections, and subtasks",
    "List, Board, Calendar, and Timeline views",
    "Inline editing and bulk actions",
    "Priority, tags, assignees, and due dates",
    "Comments and activity history",
    "Powerful filters, search, and saved views",
    "AI: generate tasks from goals",
    "Export and calendar sync"
  ];

  return (
    <div className="min-h-screen bg-[#0f1116] text-gray-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0B0F14] to-[#0f1116] border-b border-gray-800">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-[128px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-[128px] animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto">

            <Badge className="bg-red-600/20 text-red-400 border-red-500/30 mb-6 text-sm px-4 py-1">
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Task Management
            </Badge>
            
            <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
              Manage Tasks Like a
              <span className="bg-gradient-to-r from-red-400 via-pink-400 to-orange-400 bg-clip-text text-transparent"> Pro</span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Organize projects, track progress, and collaborate with your team. 
              Everything you need to stay productive and ship faster.
            </p>

            <div className="flex items-center justify-center gap-4 mb-12">
              <a href="https://pro.kodebase.us/Tasks" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white shadow-lg shadow-red-500/30 transition-all duration-200 hover:scale-105 text-lg px-8 py-6">

                  <CheckCircle2 className="w-5 h-5 mr-2" />
                  Start Managing Tasks
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
              <a href="https://pro.kodebase.us/Pricing" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-gray-700 hover:bg-gray-800 hover:text-white text-gray-300 px-8 py-6 text-lg">

                  Get Started Free
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Why Our Task Management?</h2>
          <p className="text-xl text-gray-400">Built for modern teams and solo developers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}>

                <Card className="bg-[#16181d] border-gray-700/50 hover:border-red-500/50 transition-all duration-300 h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-red-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                    <p className="text-gray-400">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Powerful Features</h2>
          <p className="text-xl text-gray-400">Everything you need to stay organized</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-start gap-3 p-4 bg-[#16181d] border border-gray-700/50 rounded-lg hover:border-red-500/30 transition-all duration-200">

              <Check className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <span className="text-gray-300">{feature}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <Card className="relative overflow-hidden border-red-500/30">
          <CardContent className="p-0">
            <div className="relative min-h-[300px] bg-gradient-to-br from-[#2d1b1b] via-[#1e1b1b] to-[#0f1116] flex items-center justify-center p-12">
              <div className="relative z-10 text-center max-w-3xl">
                <h2 className="text-4xl font-bold text-white mb-4">
                  Ready to Get Organized?
                </h2>
                <p className="text-xl text-gray-300 mb-8">
                  Start managing your projects and tasks more effectively today
                </p>
                <a href="https://pro.kodebase.us/Tasks" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white shadow-lg shadow-red-500/30 transition-all duration-200 hover:scale-105 text-lg px-8 py-6">

                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    Start Now
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}