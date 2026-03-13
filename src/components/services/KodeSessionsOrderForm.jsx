import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Loader2, Clock, Video, Heart } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useNavigate } from "react-router-dom";
import { trackEvent } from "@/components/GoogleAnalytics";
import { sendResendEmail } from "@/components/sendResendEmail";
import { redirectToStripeCheckout } from "@/components/services/useStripeCheckout";

const sessionPlans = [
  { id: "1-hour", name: "1 Hour Session", price: 7500, label: "1 Hour ($75)", icon: Clock },
  { id: "2-hour", name: "2 Hour Session", price: 15000, label: "2 Hours ($150)", icon: Video },
  { id: "kodecare", name: "KodeCare Application", price: null, label: "KodeCare ($50/hr)", icon: Heart },
];

export default function KodeSessionsOrderForm() {
  const [step, setStep] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [formData, setFormData] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const set = (key, val) => setFormData(prev => ({ ...prev, [key]: val }));

  // Step 0: Select plan and pay with Stripe
  const handleSelectPlan = async (planId) => {
    if (planId === "kodecare") {
      // KodeCare goes to different page
      navigate("/services/kodecare");
      return;
    }

    setSelectedPlan(planId);
    setSubmitting(true);

    try {
      const plan = sessionPlans.find(p => p.id === planId);
      
      // Redirect to Stripe checkout
      await redirectToStripeCheckout({
        service_name: `Kode Session — ${plan.name}`,
        amount_cents: plan.price,
        customer_email: formData.email || "pending",
        customer_name: formData.full_name || "Guest",
        metadata: { service_type: "Kode Session", session_type: planId },
      });
    } catch (err) {
      console.error('Stripe redirect error:', err);
      setSubmitting(false);
    }
  };

  // Step 1: Details form after payment
  const handleSubmitDetails = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Create session booking
      await base44.entities.SessionBooking.create({
        full_name: formData.full_name,
        email: formData.email,
        project_name: formData.project_name || "",
        app_url: formData.app_url || "",
        platform: formData.platform || "",
        session_type: selectedPlan,
        problem_summary: formData.problem_summary || "",
        timezone: formData.timezone || "",
        preferred_dates: formData.preferred_dates || "",
        urgency: formData.urgency || "flexible",
        links_or_notes: formData.links_or_notes || "",
        status: "pending_scheduling",
      });

      // Send confirmation email
      await sendResendEmail({
        to: "will@kodeagency.us",
        subject: `[Kode Sessions] New Booking — ${formData.full_name}`,
        body: `New Kode Session booking (payment received)!\n\nName: ${formData.full_name}\nEmail: ${formData.email}\nSession Type: ${selectedPlan}\nProject: ${formData.project_name || "—"}\nApp URL: ${formData.app_url || "—"}\nProblem/Goal: ${formData.problem_summary || "—"}\nTimezone: ${formData.timezone || "—"}\nPreferred Times: ${formData.preferred_dates || "—"}\nUrgency: ${formData.urgency || "—"}`
      });

      trackEvent('purchase', {
        event_category: 'service_order',
        service_type: 'Kode Sessions',
        session_type: selectedPlan,
      });

      // CRM auto-intake (fire and forget)
      const priceMap = { "1-hour": 75, "2-hour": 150 };
      base44.functions.invoke('crmIntake', {
        full_name: formData.full_name || '',
        email: formData.email || '',
        service_type: 'Kode Sessions',
        source_page: 'Kode Sessions',
        lead_type: 'booking',
        estimated_value: priceMap[selectedPlan] || 0,
        urgency: formData.urgency === 'asap' ? 'high' : formData.urgency === 'this-week' ? 'medium' : 'low',
        notes: formData.problem_summary || '',
        form_data: formData,
      }).catch(e => console.warn('CRM intake failed (non-blocking):', e));

      navigate("/services/thank-you/session");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = "bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500";

  return (
    <section className="py-20" id="form">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          {step === 0 ? (
            // Step 0: Select plan and pay
            <>
              <h2 className="text-3xl font-bold text-white text-center mb-2">Book a Kode Session</h2>
              <p className="text-gray-400 text-center text-sm mb-10">Choose your session type and pay with Stripe. We'll then collect your details and schedule the call.</p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {sessionPlans.map(plan => {
                  const Icon = plan.icon;
                  const isSelected = selectedPlan === plan.id;
                  return (
                    <button
                      key={plan.id}
                      onClick={() => {
                        if (plan.id === "kodecare") {
                          navigate("/services/kodecare");
                        } else {
                          handleSelectPlan(plan.id);
                        }
                      }}
                      disabled={submitting}
                      className={`p-6 rounded-xl border-2 transition-all text-left
                        ${isSelected ? "border-red-500 bg-red-500/10" : "border-gray-700 bg-[#161b22] hover:border-gray-600"}
                        ${submitting ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
                      `}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <Icon className="w-6 h-6 text-red-500" />
                        {isSelected && submitting && <Loader2 className="w-5 h-5 animate-spin text-red-500" />}
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-1">{plan.name}</h3>
                      {plan.price && (
                        <p className="text-2xl font-bold text-white">${(plan.price / 100).toFixed(0)}</p>
                      )}
                      {!plan.price && (
                        <p className="text-sm text-gray-400">Apply for monthly retainer</p>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-blue-300 text-sm">
                <p>After payment, you'll complete your details and we'll schedule your session.</p>
              </div>
            </>
          ) : (
            // Step 1: Details form (after payment redirect)
            <>
              <h2 className="text-3xl font-bold text-white text-center mb-2">Session Details</h2>
              <p className="text-gray-400 text-center text-sm mb-8">Thanks for your payment! Now let's get your session scheduled.</p>

              <form onSubmit={handleSubmitDetails} className="space-y-4 bg-[#161b22] border border-gray-800 rounded-xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="Full Name *" className={inputClass} value={formData.full_name || ""} onChange={(e) => set("full_name", e.target.value)} required />
                  <Input type="email" placeholder="Email Address *" className={inputClass} value={formData.email || ""} onChange={(e) => set("email", e.target.value)} required />
                </div>

                <Input placeholder="Project Name" className={inputClass} value={formData.project_name || ""} onChange={(e) => set("project_name", e.target.value)} />
                
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="App URL (if applicable)" className={inputClass} value={formData.app_url || ""} onChange={(e) => set("app_url", e.target.value)} />
                  <Input placeholder="Platform (Base44, etc.)" className={inputClass} value={formData.platform || ""} onChange={(e) => set("platform", e.target.value)} />
                </div>

                <Textarea placeholder="Describe your main problem or goal for the session *" className={`${inputClass} min-h-[100px]`} value={formData.problem_summary || ""} onChange={(e) => set("problem_summary", e.target.value)} required />

                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="Your Timezone (e.g. CST, EST, PST)" className={inputClass} value={formData.timezone || ""} onChange={(e) => set("timezone", e.target.value)} />
                  <Input placeholder="Preferred dates/times" className={inputClass} value={formData.preferred_dates || ""} onChange={(e) => set("preferred_dates", e.target.value)} />
                </div>

                <Select value={formData.urgency || ""} onValueChange={(v) => set("urgency", v)}>
                  <SelectTrigger className={inputClass}><SelectValue placeholder="How urgent is this?" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="flexible">Flexible</SelectItem>
                    <SelectItem value="this-week">This week</SelectItem>
                    <SelectItem value="asap">ASAP</SelectItem>
                  </SelectContent>
                </Select>

                <Textarea placeholder="Links, screenshots, or additional notes" className={`${inputClass} min-h-[80px]`} value={formData.links_or_notes || ""} onChange={(e) => set("links_or_notes", e.target.value)} />

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(0)}
                    className="flex-1"
                    disabled={submitting}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-6 text-lg font-semibold"
                  >
                    {submitting ? (
                      <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Confirming...</>
                    ) : (
                      <><ArrowRight className="w-5 h-5 mr-2" /> Confirm & Schedule</>
                    )}
                  </Button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}