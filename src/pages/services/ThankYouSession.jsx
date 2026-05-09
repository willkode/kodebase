import React from "react";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";

export default function ThankYouSession() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white flex items-center justify-center px-6">
      <SEO pageName="ThankYouSession" title="Session Request Received — KodeBase" noindex />
      <div className="max-w-lg text-center">
        <CheckCircle2 className="w-16 h-16 text-green-400 mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-white mb-4">Your session request is in.</h1>
        <div className="space-y-3 text-gray-300 text-sm mb-8 text-left bg-[#161b22] border border-gray-800 rounded-xl p-6">
          <p>We received your details and will review them shortly.</p>
          <p>Check your email for a confirmation message with next steps.</p>
          <p>You'll receive scheduling and payment info within 24 hours.</p>
          <p className="font-medium text-white mt-4">To prepare:</p>
          <ul className="list-disc list-inside space-y-1 text-gray-400">
            <li>Have your app URL ready</li>
            <li>Write down your top 2–3 goals for the session</li>
            <li>Prepare screen share access</li>
          </ul>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/services">
            <Button className="bg-white/10 border border-white/20 text-white hover:bg-white/20 px-6 py-5">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Services
            </Button>
          </Link>
          <Link to="/services/kode-sessions">
            <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-5">
              View Kode Sessions
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}