import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Loader2, Clock, Video, Heart, Calendar } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useNavigate } from "react-router-dom";
import { trackEvent } from "@/components/GoogleAnalytics";
import { sendResendEmail } from "@/components/sendResendEmail";
import { redirectToStripeCheckout } from "@/components/services/useStripeCheckout";
import { useCart } from "@/components/useCart";
import AddToCartButton from "@/components/services/AddToCartButton";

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
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const navigate = useNavigate();

  const set = (key, val) => setFormData(prev => ({ ...prev, [key]: val }));

  // Check authentication on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const currentUser = await base44.auth.me();
        setUser(currentUser);
        
        // Resume pending checkout after login
        if (currentUser) {
          const pending = localStorage.getItem('pendingKodeSession');
          if (pending) {
            const data = JSON.parse(pending);
            setSelectedPlan(data.plan);
            setFormData(data.formData);
            localStorage.removeItem('pendingKodeSession');
            // Auto-submit after a brief delay
            setTimeout(() => handleSelectPlan(data.plan), 100);
          }
        }
      } catch (err) {
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    };
    checkAuth();
  }, []);

  // Fetch available slots when step 1 is reached
  useEffect(() => {
    if (step === 1) {
      fetchAvailableSlots();
    }
  }, [step]);

  const fetchAvailableSlots = async () => {
    setLoadingSlots(true);
    try {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() + 1); // Start tomorrow
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 14); // Show 14 days

      const sessionMinutes = selectedPlan === "1-hour" ? 60 : 120;

      const result = await base44.functions.invoke('getAvailableSlots', {
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        sessionMinutes
      });

      setAvailableSlots(result.data.available || []);
    } catch (err) {
      console.error('Error fetching slots:', err);
      setAvailableSlots([]);
    } finally {
      setLoadingSlots(false);
    }
  };

  // Step 0: Select plan and pay with Stripe
  const handleSelectPlan = async (planId) => {
    if (!user) {
      localStorage.setItem('pendingKodeSession', JSON.stringify({ plan: planId, formData }));
      base44.auth.redirectToLogin(window.location.pathname);
      return;
    }

    if (planId === "kodecare") {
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
        customer_email: user.email,
        customer_name: user.full_name,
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
    
    if (!formData.selected_time) {
      alert('Please select a time slot');
      return;
    }

    setSubmitting(true);

    try {
      const selectedSlot = availableSlots.find(s => s.start === formData.selected_time);
      if (!selectedSlot) throw new Error('Invalid time slot selected');

      // Create calendar event
      const eventResult = await base44.functions.invoke('createSessionEvent', {
        startTime: selectedSlot.start,
        endTime: selectedSlot.end,
        customerEmail: formData.email,
        customerName: formData.full_name,
        sessionType: selectedPlan === "1-hour" ? "1 Hour" : "2 Hours"
      });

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
        scheduled_start: selectedSlot.start,
        scheduled_end: selectedSlot.end,
        urgency: formData.urgency || "flexible",
        links_or_notes: formData.links_or_notes || "",
        calendar_event_id: eventResult.data.event_id,
        meeting_link: eventResult.data.meeting_link,
        status: "confirmed",
      });

      // Send confirmation email
      await sendResendEmail({
        to: formData.email,
        subject: `Your Kode Session is Scheduled! 🎉`,
        body: `Hi ${formData.full_name}!\n\nYour Kode Session is confirmed!\n\nSession Type: ${selectedPlan === "1-hour" ? "1 Hour" : "2 Hours"}\nTime: ${selectedSlot.display} (CST)\n\nMeeting Link: ${eventResult.data.meeting_link || "You'll receive a calendar invite"}\n\nSee you soon!\n- Will`
      });

      await sendResendEmail({
        to: "will@kodeagency.us",
        subject: `[Kode Sessions] New Booking — ${formData.full_name}`,
        body: `New Kode Session booking (CONFIRMED & SCHEDULED)!\n\nName: ${formData.full_name}\nEmail: ${formData.email}\nSession Type: ${selectedPlan}\nScheduled: ${selectedSlot.display} (CST)\nProject: ${formData.project_name || "—"}\nProblem/Goal: ${formData.problem_summary || "—"}\n\nMeeting Link: ${eventResult.data.meeting_link || "See calendar"}`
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

      // Redirect to booking details page instead
      navigate(`/services/kode-sessions#form`);
    } catch (err) {
      console.error('Booking error:', err);
      alert('Error confirming booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = "bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500";

  if (authLoading) {
    return (
      <section className="py-20" id="form">
        <div className="container mx-auto px-6 flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-red-500" />
        </div>
      </section>
    );
  }

  return (
    <section className="py-20" id="form">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          {step === 0 ? (
            // Step 0: Select plan and pay
            <>
              <h2 className="text-3xl font-bold text-white text-center mb-2">Book a Kode Session</h2>
              <p className="text-gray-400 text-center text-sm mb-10">Choose your session type and pay with Stripe. We'll then collect your details and schedule the call.</p>
              
              {!user && (
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-blue-300 text-sm mb-8">
                  <p className="mb-3">You must create an account to book a session.</p>
                  <Button onClick={() => base44.auth.redirectToLogin()} className="bg-blue-600 hover:bg-blue-700 text-white w-full">
                    Create Account & Sign In
                  </Button>
                </div>
              )}

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {sessionPlans.map(plan => {
                   const Icon = plan.icon;
                   const isSelected = selectedPlan === plan.id;
                   return (
                     <div
                       key={plan.id}
                       className={`p-6 rounded-xl border-2 transition-all text-center
                         ${isSelected ? "border-red-500 bg-red-500/10" : "border-gray-700 bg-[#161b22] hover:border-gray-600"}
                       `}
                     >
                       <Icon className="w-8 h-8 text-red-500 mx-auto mb-4" />
                       <h3 className="text-lg font-semibold text-white mb-2">{plan.name}</h3>
                       {plan.price && (
                         <>
                           <p className="text-3xl font-bold text-white mb-1">${(plan.price / 100).toFixed(0)}</p>
                           <p className="text-xs text-gray-400 mb-6">one-time</p>
                         </>
                       )}
                       {!plan.price && (
                         <>
                           <p className="text-3xl font-bold text-white mb-1">$50</p>
                           <p className="text-xs text-gray-400 mb-6">per hour · 10hr minimum/month</p>
                         </>
                       )}
                       <Button
                         onClick={() => {
                           if (plan.id === "kodecare") {
                             navigate("/services/kodecare");
                           } else {
                             handleSelectPlan(plan.id);
                           }
                         }}
                         disabled={submitting && isSelected}
                         className={`w-full py-3 font-semibold transition-all
                           ${plan.id === "kodecare" 
                             ? "bg-transparent border border-gray-600 text-white hover:border-gray-500 hover:bg-gray-800/50" 
                             : "bg-red-600 hover:bg-red-700 text-white"
                           }
                         `}
                       >
                         {isSelected && submitting ? (
                           <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Processing...</>
                         ) : plan.id === "kodecare" ? (
                           "Apply for KodeCare"
                         ) : plan.id === "1-hour" ? (
                           "Book 1 Hour"
                         ) : (
                           "Book 2 Hours"
                         )}
                       </Button>
                     </div>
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
              <h2 className="text-3xl font-bold text-white text-center mb-2">Session Details & Schedule</h2>
              <p className="text-gray-400 text-center text-sm mb-8">Thanks for your payment! Confirm your details and pick a time.</p>

              <form onSubmit={handleSubmitDetails} className="space-y-4 bg-[#161b22] border border-gray-800 rounded-xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="Full Name *" className={inputClass} value={formData.full_name || user?.full_name || ""} onChange={(e) => set("full_name", e.target.value)} required />
                  <Input type="email" placeholder="Email Address *" className={inputClass} value={formData.email || user?.email || ""} onChange={(e) => set("email", e.target.value)} required />
                </div>

                <Input placeholder="Project Name" className={inputClass} value={formData.project_name || ""} onChange={(e) => set("project_name", e.target.value)} />
                
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="App URL (if applicable)" className={inputClass} value={formData.app_url || ""} onChange={(e) => set("app_url", e.target.value)} />
                  <Input placeholder="Platform (Base44, etc.)" className={inputClass} value={formData.platform || ""} onChange={(e) => set("platform", e.target.value)} />
                </div>

                <Textarea placeholder="Describe your main problem or goal for the session *" className={`${inputClass} min-h-[100px]`} value={formData.problem_summary || ""} onChange={(e) => set("problem_summary", e.target.value)} required />

                <Input placeholder="Your Timezone (e.g. CST, EST, PST)" className={inputClass} value={formData.timezone || ""} onChange={(e) => set("timezone", e.target.value)} />

                <Select value={formData.urgency || ""} onValueChange={(v) => set("urgency", v)}>
                  <SelectTrigger className={inputClass}><SelectValue placeholder="How urgent is this?" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="flexible">Flexible</SelectItem>
                    <SelectItem value="this-week">This week</SelectItem>
                    <SelectItem value="asap">ASAP</SelectItem>
                  </SelectContent>
                </Select>

                <Textarea placeholder="Links, screenshots, or additional notes" className={`${inputClass} min-h-[80px]`} value={formData.links_or_notes || ""} onChange={(e) => set("links_or_notes", e.target.value)} />

                {/* Available Time Slots */}
                <div className="pt-6 border-t border-gray-700">
                  <label className="block text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-red-500" />
                    Select Your Time Slot *
                  </label>
                  
                  {loadingSlots ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="w-5 h-5 animate-spin text-red-500 mr-2" />
                      <span className="text-gray-400">Finding available times...</span>
                    </div>
                  ) : availableSlots.length > 0 ? (
                    <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto">
                      {availableSlots.map(slot => (
                        <button
                          key={slot.start}
                          type="button"
                          onClick={() => set("selected_time", slot.start)}
                          className={`p-3 rounded-lg border-2 transition-all text-sm font-medium
                            ${formData.selected_time === slot.start 
                              ? "border-red-500 bg-red-500/10 text-white" 
                              : "border-gray-700 bg-[#0d1117] text-gray-300 hover:border-gray-600"
                            }
                          `}
                        >
                          {slot.display}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 text-yellow-200 text-sm">
                      No available slots found. Please contact us directly.
                    </div>
                  )}
                </div>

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
                    disabled={submitting || !formData.selected_time}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-6 text-lg font-semibold disabled:opacity-50"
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