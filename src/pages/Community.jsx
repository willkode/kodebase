import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, MessageCircle, Zap, Heart, CheckCircle, Loader2 } from "lucide-react";

const benefits = [
  { icon: MessageCircle, title: "Real-time Help", description: "Get answers from Will and the community" },
  { icon: Zap, title: "Exclusive Content", description: "Early access to tutorials and resources" },
  { icon: Users, title: "Network", description: "Connect with 2,000+ builders" },
  { icon: Heart, title: "Support", description: "Share your work and get feedback" },
];

export default function Community() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className="bg-[#0a0e17] min-h-screen">
      <section className="relative pt-20 pb-24 overflow-hidden">
        {/* Background effects */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[200px]"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            {/* Discord icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 bg-[#5865F2]/20 rounded-2xl mb-8">
              <svg className="w-10 h-10 text-[#5865F2]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z"/>
              </svg>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Join the
              <span className="block bg-gradient-to-r from-[#5865F2] to-purple-400 bg-clip-text text-transparent">
                KodeBase Community
              </span>
            </h1>

            <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
              Connect with 2,000+ vibe coders, get help from Will Kode, and access exclusive resources. 
              Enter your email to receive an invite to our Discord server.
            </p>

            {/* Email Form */}
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-12">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-[#1a2332] border-gray-700 text-white placeholder-gray-500 h-12 focus:border-[#5865F2]"
                />
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="bg-[#5865F2] hover:bg-[#4752C4] text-white h-12 px-8 font-semibold"
                >
                  {isSubmitting ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending...</>
                  ) : (
                    'Get Invite'
                  )}
                </Button>
              </form>
            ) : (
              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6 max-w-md mx-auto mb-12">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Check Your Inbox!</h3>
                <p className="text-gray-400">
                  We've sent a Discord invite link to <span className="text-white">{email}</span>
                </p>
              </div>
            )}

            {/* Member count */}
            <div className="flex items-center justify-center gap-2 text-gray-400 mb-16">
              <div className="flex -space-x-2">
                {[1,2,3,4,5].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-rose-500 border-2 border-[#0a0e17] flex items-center justify-center text-white text-xs font-bold">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <span className="ml-2">Join 2,000+ members</span>
            </div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-[#1a2332] border border-gray-800 rounded-xl p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-[#5865F2]/20 rounded-xl mb-4">
                    <benefit.icon className="w-6 h-6 text-[#5865F2]" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">{benefit.title}</h3>
                  <p className="text-gray-500 text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 bg-[#0f1923]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">What You'll Find Inside</h2>
            <p className="text-gray-400">Our Discord is your home for learning, building, and growing</p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="font-semibold text-white mb-2">Help Channels</h3>
              <p className="text-gray-500 text-sm">Get unstuck fast with help from the community and Will himself</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="font-semibold text-white mb-2">Ship Showcases</h3>
              <p className="text-gray-500 text-sm">Share your projects and get feedback from fellow builders</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="font-semibold text-white mb-2">Learning Resources</h3>
              <p className="text-gray-500 text-sm">Exclusive tutorials, prompts, and templates for members</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}