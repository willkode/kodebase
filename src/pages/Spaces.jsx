import React from 'react';
import { Button } from "@/components/ui/button";
import { Cloud, Zap, ArrowRight, Server, Terminal, Shield, Cpu } from "lucide-react";
import NoIndex from "@/components/seo/NoIndex";

const features = [
  { icon: <Server className="w-6 h-6" />, title: 'Instant Deploy', description: 'Spin up a new environment in seconds' },
  { icon: <Terminal className="w-6 h-6" />, title: 'Full Terminal', description: 'Access a complete terminal environment' },
  { icon: <Shield className="w-6 h-6" />, title: 'Secure', description: 'Isolated environments with enterprise security' },
  { icon: <Cpu className="w-6 h-6" />, title: 'Scalable', description: 'Scale resources up or down as needed' },
];

export default function Spaces() {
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
              <Cloud className="w-4 h-4" />
              Pro Tool
            </div>

            <div className="text-6xl mb-6">☁️</div>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
              <span className="bg-gradient-to-r from-red-400 to-rose-400 bg-clip-text text-transparent">Spaces</span>
            </h1>
            <p className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto">
              Lightweight VPS environments for development and testing. Your cloud workspace, instantly available.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold">
                <Zap className="w-5 h-5 mr-2" />
                Create Space
              </Button>
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800/50 px-8 py-6 text-lg">
                View Pricing
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-[#0f1923]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Space Features</h2>
            <p className="text-gray-400 text-lg">Everything you need for cloud development</p>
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

      {/* Terminal Demo */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-[#1a2332] border border-gray-800 rounded-2xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 bg-[#0f1923] border-b border-gray-800">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-gray-500 text-sm ml-2">space-1 — bash</span>
              </div>
              <div className="p-6 font-mono text-sm">
                <div className="text-green-400">user@space-1:~$</div>
                <div className="text-gray-400 mt-2">Welcome to KodeBase Spaces!</div>
                <div className="text-gray-400 mt-1">Your development environment is ready.</div>
                <div className="text-gray-400 mt-4">Available commands:</div>
                <div className="text-gray-500 mt-1">  • npm, yarn, pnpm</div>
                <div className="text-gray-500">  • node, python, go</div>
                <div className="text-gray-500">  • git, docker</div>
                <div className="text-green-400 mt-4">user@space-1:~$ <span className="animate-pulse">_</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-red-900/20 to-rose-900/20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Launch Your Space</h2>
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