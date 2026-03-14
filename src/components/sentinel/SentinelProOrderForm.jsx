import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Loader2, Shield } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useNavigate } from "react-router-dom";
import { trackEvent } from "@/components/GoogleAnalytics";
import { sendResendEmail } from "@/components/sendResendEmail";
import { useCart } from "@/components/useCart";

export default function SentinelProOrderForm() {
  const [formData, setFormData] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const set = (key, val) => setFormData(prev => ({ ...prev, [key]: val }));
  const commonClass = "bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500";

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const currentUser = await base44.auth.me();
        setUser(currentUser);
      } catch (err) {
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    };
    checkAuth();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      base44.auth.redirectToLogin();
      return;
    }

    setSubmitting(true);

    try {
      // Create the order
      await base44.entities.ServiceOrder.create({
        service_type: "sentinel-pro",
        package_name: "Sentinel Pro",
        full_name: formData.full_name,
        email: formData.email,
        app_name: formData.app_name,
        app_url: formData.app_url,
        notes: [
          `Company: ${formData.company_name || "—"}`,
          `App Stage: ${formData.app_stage || "—"}`,
          `Users: ${formData.number_of_users || "—"}`,
          `Sensitive Entities: ${formData.sensitive_entities || "—"}`,
          `Current Security: ${formData.current_security_setup || "—"}`,
          `Main Goal: ${formData.main_goal || "—"}`,
        ].join("\n"),
        price: 250,
        payment_status: "pending",
        fulfillment_status: "pending",
      });

      // Send email notification
      await sendResendEmail({
        to: "will@kodeagency.us",
        subject: `[Sentinel Pro] New Order — ${formData.full_name}`,
        body: `New Sentinel Pro order!\n\nName: ${formData.full_name}\nEmail: ${formData.email}\nCompany: ${formData.company_name || "—"}\nApp: ${formData.app_name} (${formData.app_url})\nStage: ${formData.app_stage || "—"}\nUsers: ${formData.number_of_users || "—"}\nSensitive Entities: ${formData.sensitive_entities || "—"}\nCurrent Security: ${formData.current_security_setup || "—"}\nMain Goal: ${formData.main_goal || "—"}`
      });

      // Track event
      trackEvent('purchase', {
        event_category: 'service_order',
        service_type: 'Sentinel Pro',
        value: 250,
        currency: 'USD',
      });

      // CRM auto-intake (fire and forget)
      base44.functions.invoke('crmIntake', {
        full_name: formData.full_name || '',
        email: formData.email || '',
        company_name: formData.company_name || '',
        service_type: 'Sentinel Pro',
        source_page: 'Sentinel Pro',
        lead_type: 'booking',
        estimated_value: 250,
        urgency: 'medium',
        notes: formData.main_goal || '',
        form_data: formData,
      }).catch(e => console.warn('CRM intake failed (non-blocking):', e));

      // Add to cart and navigate
      addToCart({
        serviceType: 'sentinel-pro',
        service_name: "Sentinel Pro — Custom Setup + Security Hardening",
        amount_cents: 25000,
        description: "Custom Sentinel setup + security hardening",
        details: {
          app_name: formData.app_name,
          app_url: formData.app_url,
          company: formData.company_name,
        },
      });
      navigate('/cart');
    } finally {
      setSubmitting(false);
    }
  };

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
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-2">Order Sentinel Pro</h2>
          <p className="text-gray-400 text-center text-sm mb-8">$250 one-time · 30-min onboarding call included</p>
          
          {!user && (
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-blue-300 text-sm mb-8">
              <p className="mb-3">You must create an account to order Sentinel Pro.</p>
              <Button onClick={() => base44.auth.redirectToLogin()} className="bg-blue-600 hover:bg-blue-700 text-white w-full">
                Create Account & Sign In
              </Button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 bg-[#161b22] border border-gray-800 rounded-xl p-8" disabled={!user}>
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="Full Name *" className={commonClass} value={formData.full_name || ""} onChange={(e) => set("full_name", e.target.value)} required />
              <Input type="email" placeholder="Email Address *" className={commonClass} value={formData.email || ""} onChange={(e) => set("email", e.target.value)} required />
            </div>
            <Input placeholder="Company Name" className={commonClass} value={formData.company_name || ""} onChange={(e) => set("company_name", e.target.value)} />
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="App Name *" className={commonClass} value={formData.app_name || ""} onChange={(e) => set("app_name", e.target.value)} required />
              <Input placeholder="App URL *" className={commonClass} value={formData.app_url || ""} onChange={(e) => set("app_url", e.target.value)} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Select value={formData.app_stage || ""} onValueChange={(v) => set("app_stage", v)}>
                <SelectTrigger className={commonClass}><SelectValue placeholder="App Stage" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="mvp">MVP / Early</SelectItem>
                  <SelectItem value="launched">Launched</SelectItem>
                  <SelectItem value="scaling">Scaling</SelectItem>
                  <SelectItem value="enterprise">Enterprise</SelectItem>
                </SelectContent>
              </Select>
              <Input placeholder="Approx. number of users" className={commonClass} value={formData.number_of_users || ""} onChange={(e) => set("number_of_users", e.target.value)} />
            </div>
            <Input placeholder="Sensitive entities (e.g. Users, Orders, Payments)" className={commonClass} value={formData.sensitive_entities || ""} onChange={(e) => set("sensitive_entities", e.target.value)} />
            <Textarea placeholder="Describe your current security setup (if any)" className={`${commonClass} min-h-[80px]`} value={formData.current_security_setup || ""} onChange={(e) => set("current_security_setup", e.target.value)} />
            <Textarea placeholder="What's your main goal for Sentinel Pro? *" className={`${commonClass} min-h-[80px]`} value={formData.main_goal || ""} onChange={(e) => set("main_goal", e.target.value)} required />

            <Button type="submit" disabled={submitting} className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-lg font-semibold">
              {submitting ? (
                <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Processing Order...</>
              ) : (
                <><Shield className="w-5 h-5 mr-2" /> Place Order — $250 <ArrowRight className="w-5 h-5 ml-2" /></>
              )}
            </Button>
            <p className="text-gray-500 text-xs text-center mt-2">You'll schedule your onboarding call on the next step.</p>
          </form>
        </div>
      </div>
    </section>
  );
}