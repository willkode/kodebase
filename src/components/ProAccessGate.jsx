import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Lock, LogIn, Sparkles, Rocket, Bug, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function ProAccessGate({ isLoggedIn, toolName = "this tool", icon: Icon = Lock }) {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white flex items-center justify-center p-6">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl" />
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative max-w-lg w-full"
      >
        <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-purple-500 to-pink-500" />
          
          <div className="p-8 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
              {isLoggedIn ? (
                <Lock className="w-10 h-10 text-purple-400" />
              ) : (
                <LogIn className="w-10 h-10 text-purple-400" />
              )}
            </div>
            
            <h1 className="text-2xl font-bold text-white mb-3">
              {isLoggedIn ? "Pro Membership Required" : "Sign In Required"}
            </h1>
            
            <p className="text-gray-400 mb-8">
              {isLoggedIn 
                ? `Access to ${toolName} requires an active Pro or Lifetime membership.`
                : `Please sign in to access ${toolName}.`
              }
            </p>

            {isLoggedIn ? (
              <>
                {/* Benefits */}
                <div className="bg-[#0d1117] rounded-xl p-6 mb-6 text-left">
                  <h3 className="text-sm font-semibold text-gray-300 mb-4">What you get with Pro:</h3>
                  <ul className="space-y-3">
                    {[
                      "Full access to MVP Studio",
                      "AI-powered code reviews",
                      "Unlimited URL scans",
                      "Dev prompt generation",
                      "Priority support"
                    ].map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm text-gray-400">
                        <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3">
                  <a href="https://pro.kodebase.us/login">
                    <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-6 rounded-xl text-lg">
                      <Sparkles className="w-5 h-5 mr-2" />
                      Subscribe Now
                    </Button>
                  </a>
                  <Link to={createPageUrl('Tools')}>
                    <Button variant="outline" className="w-full border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent py-5 rounded-xl">
                      Back to Tools
                    </Button>
                  </Link>
                </div>
              </>
            ) : (
              <div className="flex flex-col gap-3">
                <a href="https://pro.kodebase.us/login">
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-6 rounded-xl text-lg">
                    <LogIn className="w-5 h-5 mr-2" />
                    Sign In
                  </Button>
                </a>
                <Link to={createPageUrl('Tools')}>
                  <Button variant="outline" className="w-full border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent py-5 rounded-xl">
                    Back to Tools
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}