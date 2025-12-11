import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Check, X, Sparkles, Zap, Crown } from "lucide-react";
import { base44 } from '@/api/base44Client';

const tools = [
  { name: 'Tasks', description: 'Manage your projects and tasks', icon: '📋' },
  { name: 'Prompt Engine', description: 'AI-powered prompt generator', icon: '🚀' },
  { name: 'MVP Mapper', description: 'Transform ideas into projects', icon: '🗺️' },
  { name: 'Prompt Analyzer', description: 'Analyze and score your prompts', icon: '📊' },
  { name: 'UI Generator', description: 'Generate beautiful UI templates', icon: '🎨' },
  { name: 'API Library', description: '500+ ready-to-use API prompts', icon: '📚' },
  { name: 'Resources', description: 'Documentation and guides', icon: '📖' },
];

const plans = [
  {
    name: 'Free',
    tagline: 'Perfect for getting started',
    price: '$0',
    period: '/ forever',
    buttonText: 'Get Started Free',
    buttonStyle: 'bg-gray-700 hover:bg-gray-600',
    features: [
      { text: 'Access to Prompt Engine', included: true },
      { text: 'Access to Prompt Analyzer', included: true },
      { text: 'Access to Resource Center', included: true },
      { text: 'Access to Community', included: true },
      { text: 'Access to API Prompt Library', included: true },
      { text: 'No access to other premium tools', included: false },
      { text: 'No task management', included: false },
      { text: 'No priority support', included: false },
    ],
  },
  {
    name: 'Pro',
    tagline: 'Full platform access for professionals',
    price: '$10',
    period: '/ per month',
    buttonText: 'Start Pro Membership',
    buttonStyle: 'bg-red-600 hover:bg-red-700',
    popular: true,
    priceId: 'price_1Sc7R40ksSrvWl45dTGhnnKB',
    mode: 'subscription',
    features: [
      { text: 'Access to Prompt Engine', included: true },
      { text: 'Access to Prompt Analyzer', included: true },
      { text: 'Access to MVP Mapper', included: true },
      { text: 'Access to API Prompt Library (500+ APIs)', included: true },
      { text: 'Access to UI Template Generator', included: true },
      { text: 'Access to Resource Center', included: true },
      { text: 'Access to Community', included: true },
      { text: 'Access to Task and Project Management', included: true },
      { text: 'Priority Support', included: true },
    ],
  },
  {
    name: 'Lifetime',
    tagline: 'Pay once, own forever',
    price: '$120',
    period: 'one-time',
    subtext: 'Never pay again',
    buttonText: 'Get Lifetime Access',
    buttonStyle: 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600',
    bestValue: true,
    priceId: 'price_1Sc7RI0ksSrvWl45nYZeZUPJ',
    mode: 'payment',
    features: [
      { text: 'Everything in Pro', included: true },
      { text: '200 prompt credits per month', included: true },
      { text: 'Lifetime access to all features', included: true },
      { text: 'All future updates included', included: true },
      { text: 'Exclusive Lifetime member badge', included: true },
      { text: 'VIP support priority', included: true },
      { text: 'Early access to new tools', included: true },
      { text: 'No recurring payments ever', included: true },
    ],
  },
];

export default function ProMembership() {
  const [loading, setLoading] = useState(null);

  const handleCheckout = async (priceId, mode) => {
    try {
      setLoading(priceId);
      const { data } = await base44.functions.invoke('createCheckout', { 
        priceId, 
        mode 
      });
      window.location.href = data.url;
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to start checkout. Please try again.');
      setLoading(null);
    }
  };
  return (
    <section id="pricing" className="bg-[#0a0e17] py-20">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-red-400 text-sm font-medium mb-4">
            <span className="w-8 h-[2px] bg-red-400"></span>
            PRO MEMBERSHIP
            <span className="w-8 h-[2px] bg-red-400"></span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Unlock Premium
            <span className="bg-gradient-to-r from-red-400 to-rose-400 bg-clip-text text-transparent"> Tools</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get access to specialized tools designed to supercharge your vibe coding journey for just <span className="text-red-400 font-semibold">$10/mo</span>
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-20">
          {tools.map((tool, index) => (
            <div 
              key={index}
              className="bg-[#1a2332] border border-gray-800 rounded-xl p-4 sm:p-5 hover:border-red-500/50 transition-all group cursor-pointer"
            >
              <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">{tool.icon}</div>
              <h4 className="font-semibold text-white text-sm sm:text-base mb-1 group-hover:text-red-400 transition-colors">
                {tool.name}
              </h4>
              <p className="text-gray-500 text-xs sm:text-sm line-clamp-2">{tool.description}</p>
            </div>
          ))}
        </div>

        {/* Pricing Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative bg-[#1a2332] rounded-2xl p-6 border ${
                plan.popular ? 'border-red-500 shadow-lg shadow-red-500/20' : 
                plan.bestValue ? 'border-amber-500 shadow-lg shadow-amber-500/20' : 
                'border-gray-800'
              }`}
            >
              {/* Badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Most Popular
                </div>
              )}
              {plan.bestValue && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <Crown className="w-3 h-3" /> Best Value
                </div>
              )}

              <div className="text-center mb-6 pt-2">
                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-gray-500 text-sm mb-4">{plan.tagline}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-500 text-sm">{plan.period}</span>
                </div>
                {plan.subtext && (
                  <p className="text-green-400 text-sm mt-1 font-medium">{plan.subtext}</p>
                )}
              </div>

              <a href="https://pro.kodebase.us/Pricing" target="_blank" rel="noopener noreferrer">
                <Button 
                  disabled={!plan.priceId}
                  className={`w-full py-5 mb-6 font-semibold text-white ${plan.buttonStyle} disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {plan.buttonText}
                </Button>
              </a>

              <ul className="space-y-3">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-2">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <X className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                    )}
                    <span className={feature.included ? 'text-gray-300 text-sm' : 'text-gray-600 text-sm'}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}