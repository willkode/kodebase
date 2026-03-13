import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, ArrowLeft, Loader2, AlertCircle, Check, Calendar, Clock, User, Heart } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useNavigate } from "react-router-dom";
import { trackEvent } from "@/components/GoogleAnalytics";
import { sendResendEmail } from "@/components/sendResendEmail";
import { redirectToStripeCheckout } from "@/components/services/useStripeCheckout";
import { motion, AnimatePresence } from "framer-motion";
import KodeCareAvailability from "./KodeCareAvailability";
import { useCart } from "@/components/useCart";

const plans = [
  { id: "kodecare-10", name: "KodeCare 10", hours: 10, price: "$500", rate: "$50/hr", desc: "Maintenance, fixes, and small improvements" },
  { id: "kodecare-20", name: "KodeCare 20", hours: 20, price: "$1,000", rate: "$50/hr", desc: "Recurring support and active projects", popular: true },
  { id: "kodecare-40", name: "KodeCare 40", hours: 40, price: "$2,000", rate: "$50/hr", desc: "Consistent execution and deeper support" },
];

const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM",
];

function getNext14Days() {
  const days = [];
  const today = new Date();
  for (let i = 1; i <= 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    if (d.getDay() !== 0 && d.getDay() !== 6) {
      days.push(d);
    }
  }
  return days;
}

function formatDate(d) {
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

function formatDateISO(d) {
  return d.toISOString().split("T")[0];
}

const steps = [
  { label: "Select Plan", icon: Heart },
  { label: "Your Details", icon: User },
  { label: "Schedule Call", icon: Calendar },
];

export default function KodeCareOrderForm({ availableHours, onOrderPlaced, loading: capacityLoading }) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const set = (key, val) => setFormData(prev => ({ ...prev, [key]: val }));

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const currentUser = await base44.auth.me();
        setUser(currentUser);
        
        // Resume pending checkout after login
        if (currentUser) {
          const pending = localStorage.getItem('pendingKodeCare');
          if (pending) {
            const data = JSON.parse(pending);
            setFormData(data);
            localStorage.removeItem('pendingKodeCare');
            // Auto-submit after a brief delay to ensure state is updated
            setTimeout(() => handleSubmit(), 100);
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

  const selectedPlan = plans.find(p => p.id === formData.plan);
  const selectedHours = selectedPlan?.hours || 0;
  const canOrder = availableHours >= selectedHours && selectedHours > 0;

  const canGoNext = () => {
    if (step === 0) return !!formData.plan && canOrder;
    if (step === 1) return !!formData.full_name && !!formData.email;
    if (step === 2) return !!formData.onboarding_date && !!formData.onboarding_time;
    return false;
  };

  const handleSubmit = async () => {
    if (!canGoNext()) return;
    
    setSubmitting(true);
    const priceMap = { "kodecare-10": 500, "kodecare-20": 1000, "kodecare-40": 2000 };

    try {
      // Add to cart with complete order details
      addToCart({
        serviceType: 'kodecare',
        service_name: `KodeCare — ${selectedPlan?.name} (${selectedHours} hrs/mo)`,
        amount_cents: priceMap[formData.plan] * 100,
        description: `${selectedHours} hours per month`,
        details: {
          plan: formData.plan,
          hours: selectedHours,
          monthlyNeeds: formData.monthly_needs,
          helpType: formData.help_type,
        },
        formData: formData,
      });

      navigate('/cart');
      setSubmitting(false);
      return;

      await base44.entities.KodeCareOrder.create({
        full_name: formData.full_name,
        email: formData.email,
        company_name: formData.company_name || "",
        website: formData.website || "",
        plan: formData.plan,
        hours: selectedHours,
        monthly_needs: formData.monthly_needs || "",
        help_type: formData.help_type || "",
        details: formData.details || "",
        onboarding_date: formData.onboarding_date,
        onboarding_time: formData.onboarding_time,
        status: "pending",
      });

      await sendResendEmail({
        to: "will@kodeagency.us",
        subject: `[KodeCare Order] ${formData.plan} — ${formData.full_name}`,
        body: `New KodeCare Order\n\nName: ${formData.full_name}\nEmail: ${formData.email}\nCompany: ${formData.company_name || "—"}\nWebsite: ${formData.website || "—"}\nPlan: ${formData.plan}\nHours: ${selectedHours}\nMonthly Needs: ${formData.monthly_needs || "—"}\nHelp Type: ${formData.help_type || "—"}\nDetails: ${formData.details || "—"}\n\nOnboarding Call: ${formData.onboarding_date} at ${formData.onboarding_time} CST`
      });

      trackEvent('purchase', {
        event_category: 'service_order',
        service_type: `KodeCare (${selectedPlan?.name})`,
        value: priceMap[formData.plan] || 0,
        currency: 'USD',
      });

      if (onOrderPlaced) onOrderPlaced(selectedHours);

      // CRM auto-intake (fire and forget)
      base44.functions.invoke('crmIntake', {
        full_name: formData.full_name || '',
        email: formData.email || '',
        company_name: formData.company_name || '',
        service_type: `KodeCare (${selectedPlan?.name || formData.plan})`,
        source_page: 'KodeCare',
        lead_type: 'booking',
        estimated_value: priceMap[formData.plan] || null,
        urgency: 'medium',
        notes: formData.help_type || formData.monthly_needs || '',
        form_data: formData,
      }).catch(e => console.warn('CRM intake failed (non-blocking):', e));

      // Redirect to Stripe checkout
      const amountCents = (priceMap[formData.plan] || 0) * 100;
      await redirectToStripeCheckout({
        service_name: `KodeCare — ${selectedPlan?.name} (${selectedHours} hrs/mo)`,
        amount_cents: amountCents,
        customer_email: user.email,
        customer_name: user.full_name,
        metadata: { service_type: "KodeCare", plan: formData.plan, hours: String(selectedHours) },
      });
    } finally {
      setSubmitting(false);
    }
  };

  const availableDays = getNext14Days();

  if (authLoading) {
    return (
      <section className="py-20" id="form">
        <div className="container mx-auto px-6 flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-red-500" />
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="py-20" id="form">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-white text-center mb-3">Place a KodeCare Order</h2>
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-8 text-center">
              <p className="text-blue-300 text-sm mb-4">You must create an account to order KodeCare.</p>
              <Button onClick={() => base44.auth.redirectToLogin()} className="bg-blue-600 hover:bg-blue-700 text-white">
                Create Account & Sign In
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20" id="form">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-3">Place a KodeCare Order</h2>
          <p className="text-gray-400 text-center text-sm mb-10">Complete these three steps to get started with your monthly retainer.</p>

          {/* Step indicator */}
          <div className="flex items-center justify-center gap-2 mb-10">
            {steps.map((s, i) => {
              const Icon = s.icon;
              const isActive = i === step;
              const isDone = i < step;
              return (
                <React.Fragment key={i}>
                  {i > 0 && (
                    <div className={`h-px w-8 sm:w-12 transition-colors ${isDone ? "bg-red-500" : "bg-gray-700"}`} />
                  )}
                  <button
                    onClick={() => { if (isDone) setStep(i); }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all
                      ${isActive ? "bg-red-500/15 text-red-400 border border-red-500/30" : ""}
                      ${isDone ? "bg-green-500/10 text-green-400 border border-green-500/20 cursor-pointer" : ""}
                      ${!isActive && !isDone ? "text-gray-500 border border-gray-800" : ""}
                    `}
                  >
                    {isDone ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                    <span className="hidden sm:inline">{s.label}</span>
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          {/* Step content */}
          <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6 sm:p-8 min-h-[400px]">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <StepPlan
                  key="plan"
                  formData={formData}
                  set={set}
                  availableHours={availableHours}
                  capacityLoading={capacityLoading}
                />
              )}
              {step === 1 && (
                <StepDetails key="details" formData={formData} set={set} selectedPlan={selectedPlan} user={user} />
              )}
              {step === 2 && (
                <StepSchedule key="schedule" formData={formData} set={set} availableDays={availableDays} selectedPlan={selectedPlan} />
              )}
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <Button
              variant="ghost"
              onClick={() => setStep(s => s - 1)}
              disabled={step === 0}
              className="text-gray-400 hover:text-white hover:bg-white/5 disabled:opacity-0"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </Button>

            {step < 2 ? (
              <Button
                onClick={() => setStep(s => s + 1)}
                disabled={!canGoNext()}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 disabled:opacity-40"
              >
                Continue <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={submitting || !canGoNext()}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 disabled:opacity-40"
              >
                {submitting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Placing Order...</> : <>Place Order <ArrowRight className="w-4 h-4 ml-2" /></>}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}


/* ─── Step 1: Plan Selection ─── */
function StepPlan({ formData, set, availableHours, capacityLoading }) {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
      <h3 className="text-xl font-semibold text-white mb-2">Choose your plan</h3>
      <p className="text-gray-400 text-sm mb-6">Select the monthly retainer that fits your needs.</p>

      <div className="space-y-3 mb-6">
        {plans.map(plan => {
          const soldOut = availableHours < plan.hours;
          const selected = formData.plan === plan.id;
          return (
            <button
              key={plan.id}
              onClick={() => !soldOut && set("plan", plan.id)}
              disabled={soldOut}
              className={`w-full text-left p-5 rounded-xl border transition-all relative
                ${selected ? "border-red-500 bg-red-500/10" : "border-gray-700 bg-[#0d1117] hover:border-gray-600"}
                ${soldOut ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}
              `}
            >
              {plan.popular && !soldOut && (
                <span className="absolute -top-2.5 right-4 bg-red-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                  Most Popular
                </span>
              )}
              {soldOut && (
                <span className="absolute -top-2.5 right-4 bg-gray-600 text-gray-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                  Sold Out
                </span>
              )}
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selected ? "border-red-500" : "border-gray-600"}`}>
                      {selected && <div className="w-2.5 h-2.5 rounded-full bg-red-500" />}
                    </div>
                    <span className="text-white font-semibold text-lg">{plan.name}</span>
                  </div>
                  <p className="text-gray-400 text-sm mt-1 ml-8">{plan.hours} hrs/mo · {plan.desc}</p>
                </div>
                <div className="text-right">
                  <div className="text-white font-bold text-xl">{plan.price}</div>
                  <div className="text-gray-500 text-xs">/month</div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="max-w-sm mx-auto">
        <KodeCareAvailability availableHours={availableHours} loading={capacityLoading} />
      </div>
    </motion.div>
  );
}


/* ─── Step 2: Customer Details ─── */
function StepDetails({ formData, set, selectedPlan, user }) {
  const inputClass = "bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500 focus:border-red-500/50 focus:ring-red-500/20";

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-white mb-1">Your details</h3>
          <p className="text-gray-400 text-sm">Tell us about you and what you need help with.</p>
        </div>
        {selectedPlan && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-1.5 text-red-400 text-xs font-medium">
            {selectedPlan.name}
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Input placeholder="Full Name *" className={inputClass} value={formData.full_name || user?.full_name || ""} onChange={(e) => set("full_name", e.target.value)} required />
          <Input type="email" placeholder="Email *" className={inputClass} value={formData.email || user?.email || ""} onChange={(e) => set("email", e.target.value)} required />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input placeholder="Company Name" className={inputClass} value={formData.company_name || ""} onChange={(e) => set("company_name", e.target.value)} />
          <Input placeholder="Website" className={inputClass} value={formData.website || ""} onChange={(e) => set("website", e.target.value)} />
        </div>
        <Input placeholder="Monthly Support Needs" className={inputClass} value={formData.monthly_needs || ""} onChange={(e) => set("monthly_needs", e.target.value)} />
        <Textarea placeholder="What kind of help do you need?" className={`${inputClass} min-h-[80px]`} value={formData.help_type || ""} onChange={(e) => set("help_type", e.target.value)} />
        <Textarea placeholder="Additional Details (optional)" className={`${inputClass} min-h-[60px]`} value={formData.details || ""} onChange={(e) => set("details", e.target.value)} />
      </div>
    </motion.div>
  );
}


/* ─── Step 3: Schedule Onboarding Call ─── */
function StepSchedule({ formData, set, availableDays, selectedPlan }) {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-white mb-1">Schedule your onboarding call</h3>
          <p className="text-gray-400 text-sm">Pick a time for a 30-minute kickoff call to align on priorities.</p>
        </div>
        {selectedPlan && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-1.5 text-red-400 text-xs font-medium">
            {selectedPlan.name}
          </div>
        )}
      </div>

      {/* Date selection */}
      <div className="mb-6">
        <label className="text-sm font-medium text-gray-300 mb-3 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-red-400" /> Select a Date
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mt-2">
          {availableDays.map(day => {
            const iso = formatDateISO(day);
            const selected = formData.onboarding_date === iso;
            return (
              <button
                key={iso}
                onClick={() => set("onboarding_date", iso)}
                className={`px-3 py-3 rounded-lg border text-center transition-all text-sm
                  ${selected ? "border-red-500 bg-red-500/15 text-white" : "border-gray-700 bg-[#0d1117] text-gray-300 hover:border-gray-600 hover:bg-[#161b22]"}
                `}
              >
                <div className="font-medium">{day.toLocaleDateString("en-US", { weekday: "short" })}</div>
                <div className="text-xs text-gray-400 mt-0.5">{day.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Time selection */}
      {formData.onboarding_date && (
        <div>
          <label className="text-sm font-medium text-gray-300 mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-red-400" /> Select a Time <span className="text-gray-500 text-xs font-normal">(CST)</span>
          </label>
          <div className="grid grid-cols-4 gap-2 mt-2">
            {timeSlots.map(slot => {
              const selected = formData.onboarding_time === slot;
              return (
                <button
                  key={slot}
                  onClick={() => set("onboarding_time", slot)}
                  className={`px-2 py-2.5 rounded-lg border text-sm transition-all
                    ${selected ? "border-red-500 bg-red-500/15 text-white font-medium" : "border-gray-700 bg-[#0d1117] text-gray-300 hover:border-gray-600 hover:bg-[#161b22]"}
                  `}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {formData.onboarding_date && formData.onboarding_time && (
        <div className="mt-6 bg-green-500/10 border border-green-500/20 rounded-xl p-4 flex items-start gap-3">
          <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-white text-sm font-medium">
              Onboarding call: {new Date(formData.onboarding_date + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} at {formData.onboarding_time} CST
            </p>
            <p className="text-gray-400 text-xs mt-1">30-minute kickoff call to align on priorities and get started.</p>
          </div>
        </div>
      )}
    </motion.div>
  );
}