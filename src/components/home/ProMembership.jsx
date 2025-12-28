import React from 'react';
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";

const features = [
  'MVP Studio - Build and track your MVPs',
  'AI Code Review - Scan and analyze your code',
  'Task & Project Management',
  'Prompt Engine - AI-powered prompt generator',
  'Prompt Analyzer - Score and optimize prompts',
  'MVP Mapper - Transform ideas into projects',
  'UI Generator - Beautiful UI templates',
  'API Library - 500+ ready-to-use API prompts',
  'Resources & Documentation',
  'Community Access',
  'Live Build Sessions',
  'Stream Reminders',
];

export default function ProMembership() {
  return (
    <section id="pricing" className="bg-[#0a0e17] py-20">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-red-400 text-sm font-medium mb-4">
            <span className="w-8 h-[2px] bg-red-400"></span>
            FREE PLATFORM
            <span className="w-8 h-[2px] bg-red-400"></span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Everything You Need
            <span className="bg-gradient-to-r from-red-400 to-rose-400 bg-clip-text text-transparent"> 100% Free</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            No credit card required. No trials. Just sign up and start building.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-8 items-start">
            {/* Left Column - Features (60%) */}
            <div className="lg:col-span-3 bg-[#1a2332] border border-gray-800 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-red-500/20 rounded-lg">
                  <Sparkles className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Full Access Included</h3>
                  <p className="text-gray-400 text-sm">All features, forever free</p>
                </div>
              </div>

              <ul className="grid sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column - CTA (40%) */}
            <div className="lg:col-span-2 bg-gradient-to-br from-red-600/20 to-rose-600/20 border border-red-500/50 rounded-2xl p-8 lg:sticky lg:top-24">
              <div className="text-center mb-8">
                <div className="inline-block p-4 bg-red-500/20 rounded-2xl mb-4">
                  <Sparkles className="w-12 h-12 text-red-400" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">
                  Start Building
                </h3>
                <p className="text-gray-300 mb-1">
                  Join the vibe coding community
                </p>
                <div className="text-5xl font-bold text-white my-6">
                  Free
                </div>
                <p className="text-gray-400 text-sm">
                  No credit card • No trials • Forever free
                </p>
              </div>

              <a href="/login">
                <Button className="w-full py-6 text-lg font-semibold bg-red-600 hover:bg-red-700 text-white rounded-xl shadow-lg shadow-red-500/30">
                  Sign Up - It's Free
                </Button>
              </a>

              <p className="text-center text-gray-500 text-xs mt-4">
                Already have an account? <a href="/login" className="text-red-400 hover:text-red-300">Sign in</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}