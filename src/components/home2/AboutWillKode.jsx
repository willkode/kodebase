import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Youtube, Code2, Users, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AboutWillKode() {
  const stats = [
    { icon: Code2, label: 'Years Coding', value: '30+' },
    { icon: Zap, label: 'Apps Built', value: '130+' },
    { icon: Users, label: 'Community', value: '10K+' },
    { icon: Youtube, label: 'Videos', value: '500+' },
  ];

  return (
    <section className="py-20 bg-[#0a0e17] relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-red-600/20 to-orange-600/20 rounded-2xl blur-xl" />
            <div className="relative bg-[#1a2332] border border-gray-800 rounded-2xl overflow-hidden">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png"
                alt="Will Kode"
                className="w-full aspect-square object-cover"
              />
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 mb-6">
              <Users className="w-4 h-4 text-red-400" />
              <span className="text-sm text-red-300">Meet Your Host</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About Will Kode
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              A 30-year veteran developer who's built 130+ apps and is passionate about teaching the next generation of builders. Will believes in the power of "vibe coding" – building fast, shipping often, and learning from real-world experience.
            </p>

            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Through KodeBase, Will shares his expertise in AI-assisted development, prompt engineering, and rapid app building. Whether you're a complete beginner or an experienced developer, you'll find practical guidance and tools to accelerate your journey.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div key={idx} className="bg-[#1a2332] border border-gray-800 rounded-xl p-4 text-center">
                    <div className="w-10 h-10 bg-red-600/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <Icon className="w-5 h-5 text-red-400" />
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-xs text-gray-500">{stat.label}</div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to="/About">
                <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg">
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <a href="https://www.youtube.com/@kodebaseofficial" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-white/5 px-6 py-3 rounded-lg">
                  <Youtube className="w-4 h-4 mr-2" />
                  Watch on YouTube
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}