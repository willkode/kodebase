import React, { useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { ExternalLink, Code, Megaphone, Rocket, Users, ArrowRight, CheckCircle } from "lucide-react";

const services = [
  { icon: Code, title: "Custom Development", description: "Full-stack web apps, SaaS platforms, and AI integrations" },
  { icon: Megaphone, title: "Marketing Strategy", description: "Growth strategies, CRO optimization, and user acquisition" },
  { icon: Rocket, title: "MVP Development", description: "Go from idea to launch in weeks, not months" },
  { icon: Users, title: "Consulting", description: "Strategic guidance for your tech and marketing challenges" },
];

const stats = [
  { value: "30+", label: "Years Experience" },
  { value: "130+", label: "Apps Built" },
  { value: "16+", label: "Years Marketing" },
  { value: "500+", label: "Clients Served" },
];

export default function HireMe() {
  const handleHireClick = () => {
    window.open('https://kodeagency.us/', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-[#0a0e17] min-h-screen">
      {/* Hero */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px]"></div>

        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 mb-8">
              <span className="text-sm text-red-300">Available for Projects</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Let's Build Something
              <span className="block bg-gradient-to-r from-red-400 to-rose-400 bg-clip-text text-transparent">
                Amazing Together
              </span>
            </h1>

            <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
              With 30+ years of development experience and 16 years in marketing, 
              I help businesses build and grow digital products that users love.
            </p>

            <Button 
              onClick={handleHireClick}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-lg shadow-red-500/25"
            >
              Visit Kode Agency <ExternalLink className="w-5 h-5 ml-2" />
            </Button>

            <p className="text-gray-500 text-sm mt-4">
              You'll be redirected to kodeagency.us
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-gray-800/50 bg-[#0f1923]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-400 to-rose-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">What I Can Help With</h2>
            <p className="text-gray-400">Full-service development and marketing expertise</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <div key={index} className="bg-[#1a2332] border border-gray-800 rounded-xl p-6 hover:border-red-500/50 transition-colors">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-red-500/20 rounded-xl mb-4">
                  <service.icon className="w-6 h-6 text-red-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{service.title}</h3>
                <p className="text-gray-500 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Work With Me */}
      <section className="py-20 bg-[#0f1923]">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Why Work With Me?</h2>
              <div className="space-y-4">
                {[
                  "30+ years of hands-on development experience",
                  "Proven track record with 130+ shipped applications",
                  "Full-stack expertise from frontend to backend",
                  "Marketing strategies that drive real growth",
                  "AI-native development for faster delivery",
                  "Direct communication, no middlemen"
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1a2332] border border-gray-800 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Ready to Start?</h3>
              <p className="text-gray-400 mb-6">
                Visit Kode Agency to learn more about our services, see our portfolio, and get in touch for a free consultation.
              </p>
              <Button 
                onClick={handleHireClick}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-6 font-semibold text-lg"
              >
                Go to Kode Agency <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <p className="text-center text-gray-500 text-sm mt-4">kodeagency.us</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}