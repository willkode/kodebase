import React from "react";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";

export default function ThankYouInquiry() {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#0a0e17] dark:text-white flex items-center justify-center px-6">
      <SEO pageName="ThankYouInquiry" title="Request Submitted — KodeBase" />
      <div className="max-w-lg text-center">
        <CheckCircle2 className="w-16 h-16 text-green-600 dark:text-green-400 mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Your request has been submitted.</h1>
        <div className="space-y-3 text-slate-700 dark:text-gray-300 text-sm mb-8 text-left bg-white dark:bg-[#161b22] border border-slate-200 dark:border-gray-800 rounded-xl p-6 shadow-sm dark:shadow-none">
          <p>Thanks for reaching out.</p>
          <p>Will will review your submission and assess fit.</p>
          <p>If it's a match, you'll hear back by email within 48 hours.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/services">
            <Button className="bg-slate-100 border border-slate-300 text-slate-900 hover:bg-slate-200 dark:bg-white/10 dark:border-white/20 dark:text-white dark:hover:bg-white/20 px-6 py-5">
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