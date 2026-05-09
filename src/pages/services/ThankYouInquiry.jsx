import React from "react";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";

export default function ThankYouInquiry() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white flex items-center justify-center px-6">
      <SEO pageName="ThankYouInquiry" title="Request Submitted — KodeBase" noindex />
      <div className="max-w-lg text-center">
        <CheckCircle2 className="w-16 h-16 text-green-400 mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-white mb-4">Your request has been submitted.</h1>
        <div className="space-y-3 text-gray-300 text-sm mb-8 text-left bg-[#161b22] border border-gray-800 rounded-xl p-6">
          <p>Thanks for reaching out.</p>
          <p>Will will review your submission and assess fit.</p>
          <p>If it's a match, you'll hear back by email within 48 hours.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/services">
            <Button className="bg-white/10 border border-white/20 text-white hover:bg-white/20 px-6 py-5">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Services
            </Button>
          </Link>
          <Link to="/services/hire-me">
            <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-5">
              View Hire Me
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}