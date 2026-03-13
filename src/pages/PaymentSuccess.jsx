import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Home } from "lucide-react";

export default function PaymentSuccess() {
  const [sessionId, setSessionId] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setSessionId(params.get('session_id'));
  }, []);

  return (
    <div className="bg-[#0a0e17] min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        <div className="bg-[#1a2332] border border-green-500/30 rounded-2xl p-12">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
          
          <h1 className="text-3xl font-bold text-white mb-3">Payment Successful!</h1>
          <p className="text-gray-400 mb-8">
            Thank you for your purchase! We've received your payment and will be in touch shortly with next steps.
          </p>
          
          {sessionId && (
            <p className="text-xs text-gray-600 mb-6">Reference: {sessionId.slice(0, 20)}...</p>
          )}
          
          <div className="space-y-3">
            <Link to="/">
              <Button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white">
                <Home className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="outline" className="w-full border-gray-700 text-gray-300 hover:bg-white/10">
                View All Services
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}