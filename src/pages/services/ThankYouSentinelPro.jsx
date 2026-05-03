import React, { useState } from "react";
import { CheckCircle2, ArrowLeft, Calendar, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { base44 } from "@/api/base44Client";
import { sendResendEmail } from "@/components/sendResendEmail";
import { Loader2 } from "lucide-react";

const TIME_SLOTS = [
  "9:00 AM CST",
  "10:00 AM CST",
  "11:00 AM CST",
  "12:00 PM CST",
  "1:00 PM CST",
  "2:00 PM CST",
  "3:00 PM CST",
  "4:00 PM CST",
];

export default function ThankYouSentinelPro() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [scheduled, setScheduled] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSchedule = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    await sendResendEmail({
      to: "will@kodeagency.us",
      subject: "[Sentinel Pro] Onboarding Call Scheduled",
      body: `A Sentinel Pro customer has scheduled their onboarding call.\n\nDate: ${date}\nTime: ${time}`
    });

    // CRM auto-intake for the scheduling step
    try {
      await base44.functions.invoke('crmIntake', {
        full_name: '',
        email: '',
        service_type: 'Sentinel Pro - Onboarding Call',
        source_page: 'Sentinel Pro Thank You',
        lead_type: 'booking',
        urgency: 'medium',
        notes: `Onboarding call scheduled: ${date} at ${time}`,
        form_data: { onboarding_date: date, onboarding_time: time },
      });
    } catch (err) {
      console.warn('CRM intake failed (non-blocking):', err);
    }

    setScheduled(true);
    setSubmitting(false);
  };

  // Get tomorrow as minimum date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#0a0e17] dark:text-white flex items-center justify-center px-6 py-20">
      <SEO pageName="ThankYouSentinelPro" title="Order Confirmed — Sentinel Pro" />
      <div className="max-w-lg w-full text-center">
        <CheckCircle2 className="w-16 h-16 text-green-600 dark:text-green-400 mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Order Confirmed!</h1>
        <p className="text-slate-700 dark:text-gray-400 mb-8">Your Sentinel Pro order has been received.</p>

        {!scheduled ? (
          <div className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-gray-800 rounded-xl p-8 text-left shadow-sm dark:shadow-none">
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="w-5 h-5 text-red-700 dark:text-red-400" />
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Schedule Your Onboarding Call</h2>
            </div>
            <p className="text-slate-700 dark:text-gray-400 text-sm mb-6">
              Pick a date and time for your 30-minute onboarding call with Will. He'll walk through your app, confirm the setup plan, and kick things off.
            </p>
            <form onSubmit={handleSchedule} className="space-y-4">
              <div>
                <label className="text-sm text-slate-700 dark:text-gray-400 mb-1 block">Preferred Date</label>
                <Input
                  type="date"
                  min={minDate}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="bg-white border-slate-300 text-slate-900 dark:bg-[#0d1117] dark:border-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label className="text-sm text-slate-700 dark:text-gray-400 mb-1 block">Preferred Time</label>
                <Select value={time} onValueChange={setTime} required>
                  <SelectTrigger className="bg-white border-slate-300 text-slate-900 dark:bg-[#0d1117] dark:border-gray-700 dark:text-white">
                    <SelectValue placeholder="Select a time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    {TIME_SLOTS.map(slot => (
                      <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button
                type="submit"
                disabled={submitting || !date || !time}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-5 text-base font-semibold"
              >
                {submitting ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Scheduling...</>
                ) : (
                  <>Schedule Call <ChevronRight className="w-4 h-4 ml-2" /></>
                )}
              </Button>
            </form>
          </div>
        ) : (
          <div className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-gray-800 rounded-xl p-8 shadow-sm dark:shadow-none">
            <div className="flex items-center gap-3 justify-center mb-4">
              <Clock className="w-5 h-5 text-green-600 dark:text-green-400" />
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Call Scheduled!</h2>
            </div>
            <p className="text-slate-700 dark:text-gray-300 text-sm mb-2">
              Your 30-minute onboarding call is set for:
            </p>
            <p className="text-slate-900 dark:text-white font-semibold text-lg mb-4">{date} at {time}</p>
            <p className="text-slate-700 dark:text-gray-400 text-sm">
              Will will send a confirmation email with a meeting link shortly.
            </p>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <Link to="/services">
            <Button className="bg-slate-100 border border-slate-300 text-slate-900 hover:bg-slate-200 dark:bg-white/10 dark:border-white/20 dark:text-white dark:hover:bg-white/20 px-6 py-5">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Services
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}