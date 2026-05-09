import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from "@/components/ui/button";
import { XCircle, ArrowLeft } from "lucide-react";
import NoIndex from "@/components/seo/NoIndex";

export default function PaymentCancelled() {
  return (
    <div className="bg-[#0a0e17] min-h-screen flex items-center justify-center p-6">
      <NoIndex />
      <div className="max-w-md w-full text-center">
        <div className="bg-[#1a2332] border border-gray-800 rounded-2xl p-12">
          <div className="w-20 h-20 bg-gray-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <XCircle className="w-10 h-10 text-gray-400" />
          </div>
          
          <h1 className="text-3xl font-bold text-white mb-3">Payment Cancelled</h1>
          <p className="text-gray-400 mb-8">
            Your payment was cancelled. No charges were made to your account.
          </p>
          
          <div className="space-y-3">
            <Link to={createPageUrl('Home')}>
              <Button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Go Back Home
              </Button>
            </Link>
            <Link to={createPageUrl('Home')} className="block">
              <Button variant="outline" className="w-full border-gray-700 text-gray-300 hover:bg-white/10">
                Try Again
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}