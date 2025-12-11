import React from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import {
  BookOpen,
  ArrowRight,
  Check,
  Code,
  FileText,
  Video,
  Layers
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ResourcesLP() {
  const navigate = useNavigate();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const benefits = [
    {
      icon: FileText,
      title: "Comprehensive Guides",
      description: "Step-by-step tutorials and documentation for all your development needs."
    },
    {
      icon: Video,
      title: "Video Tutorials",
      description: "Learn visually with our extensive library of video content."
    },
    {
      icon: Code,
      title: "Code Examples",
      description: "Ready-to-use code snippets and implementation examples."
    },
    {
      icon: Layers,
      title: "Best Practices",
      description: "Industry-standard patterns and architectural guidelines."
    }
  ];

  const categories = [
    "Prompt Engineering",
    "API Integration",
    "Frontend Development",
    "Backend Infrastructure",
    "Database Design",
    "DevOps & Deployment",
    "Testing & QA",
    "Security Best Practices"
  ];

  return (
    <div className="min-h-screen bg-[#0f1116] text-gray-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0B0F14] to-[#0f1116] border-b border-gray-800">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-[128px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[128px] animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto">

            <Badge className="bg-green-600/20 text-green-400 border-green-500/30 mb-6 text-sm px-4 py-1">
              <BookOpen className="w-4 h-4 mr-2" />
              Knowledge Base
            </Badge>
            
            <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
              Learn, Build, and
              <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent"> Grow</span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Access our comprehensive library of guides, tutorials, and documentation. 
              Everything you need to master modern development practices.
            </p>

            <div className="flex items-center justify-center gap-4 mb-12">
              <a href="https://pro.kodebase.us/Resources" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg shadow-green-500/30 transition-all duration-200 hover:scale-105 text-lg px-8 py-6">

                  <BookOpen className="w-5 h-5 mr-2" />
                  Explore Resources
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Why Our Resources?</h2>
          <p className="text-xl text-gray-400">Curated content to accelerate your learning</p>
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

                <Card className="bg-[#16181d] border-gray-700/50 hover:border-green-500/50 transition-all duration-300 h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-green-600/20 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-green-400" />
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

      {/* Categories Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Resource Categories</h2>
          <p className="text-xl text-gray-400">Organized content for every development need</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-start gap-3 p-4 bg-[#16181d] border border-gray-700/50 rounded-lg hover:border-green-500/30 transition-all duration-200">

              <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
              <span className="text-gray-300">{category}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <Card className="relative overflow-hidden border-green-500/30">
          <CardContent className="p-0">
            <div className="relative min-h-[300px] bg-gradient-to-br from-[#1b2d1b] via-[#1b2d1e] to-[#0f1116] flex items-center justify-center p-12">
              <div className="relative z-10 text-center max-w-3xl">
                <h2 className="text-4xl font-bold text-white mb-4">
                  Start Learning Today
                </h2>
                <p className="text-xl text-gray-300 mb-8">
                  Access hundreds of guides, tutorials, and best practices
                </p>
                <a href="https://pro.kodebase.us/Resources" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg shadow-green-500/30 transition-all duration-200 hover:scale-105 text-lg px-8 py-6">

                    <BookOpen className="w-5 h-5 mr-2" />
                    Browse Resources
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