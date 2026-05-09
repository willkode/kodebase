import React from "react";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";

export default function ThankYouAudit() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white flex items-center justify-center px-6">
      <SEO pageName="ThankYouAudit" title="Audit Order Confirmed — KodeBase" noindex />
      <div className="max-w-lg text-center">
        <CheckCircle2 className="w-16 h-16 text-green-400 mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-white mb-4">Your audit order is confirmed.</h1>
        <div className="space-y-3 text-gray-300 text-sm mb-8 text-left bg-[#161b22] border border-gray-800 rounded-xl p-6">
          <p>Your intake form has been received.</p>
          <p>Check your email for confirmation and next steps.</p>
          <p>If you submitted app access details, the review begins soon.</p>
          <p>You'll receive your report when the audit is complete.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/services">
            <Button className="bg-white/10 border border-white/20 text-white hover:bg-white/20 px-6 py-5">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Services
            </Button>
          </Link>
          <Link to="/services/er-service">
            <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-5">
              View ER Service
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}