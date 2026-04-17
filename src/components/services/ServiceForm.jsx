import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useNavigate } from "react-router-dom";
import { trackEvent } from "@/components/GoogleAnalytics";
import { sendResendEmail } from "@/components/sendResendEmail";
import { useCart } from "@/components/useCart";

export default function ServiceForm({ title, fields, serviceType, thankYouPath, accentClass = "bg-red-600 hover:bg-red-700", stripeConfig, bookingPath }) {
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
          const pending = localStorage.getItem('pendingCheckout');
          if (pending) {
            const data = JSON.parse(pending);
            setFormData(data);
            localStorage.removeItem('pendingCheckout');
            // Auto-submit after a brief delay to ensure state is updated
            setTimeout(() => {
              const fakeEvent = { preventDefault: () => {} };
              handleSubmit(fakeEvent);
            }, 100);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      localStorage.setItem('pendingCheckout', JSON.stringify(formData));
      base44.auth.redirectToLogin(window.location.pathname);
      return;
    }

    setSubmitting(true);

    try {
      const bodyLines = fields.map(f => `${f.label || f.name}: ${formData[f.name] || "—"}`).join("\n");

      // CRM auto-intake — run first and await so it's reliably saved
      try {
        await base44.functions.invoke('crmIntake', {
          full_name: formData.full_name || formData.name || '',
          email: formData.email || '',
          phone: formData.phone || '',
          company_name: formData.company_name || '',
          service_type: serviceType,
          source_page: serviceType,
          lead_type: 'inquiry',
          urgency: formData.urgency === 'asap' || formData.timeline === 'asap' ? 'high'
                 : formData.urgency === 'this-week' || formData.timeline === '1-2-weeks' ? 'medium'
                 : 'low',
          notes: formData.problem_summary || formData.issue_summary || formData.project_description || formData.biggest_security_concern || formData.notes || '',
          form_data: formData,
        });
      } catch (crmErr) {
        console.warn('CRM intake failed (non-blocking):', crmErr);
      }

      // Email notification — wrapped so a failure doesn't block checkout / thank-you
      try {
        await sendResendEmail({
          to: "will@kodeagency.us",
          subject: `[${serviceType}] New Request — ${formData.full_name || formData.name || "Unknown"}`,
          body: `Service: ${serviceType}\n\n${bodyLines}`
        });
      } catch (emailErr) {
        console.warn('Email notification failed (non-blocking):', emailErr);
      }

      trackEvent('generate_lead', {
        event_category: 'service_form',
        service_type: serviceType,
        form_name: title,
      });

      // If Stripe payment config is provided, add to cart
      if (stripeConfig) {
        const resolvedConfig = typeof stripeConfig === 'function' ? stripeConfig(formData) : stripeConfig;
        if (resolvedConfig && resolvedConfig.amount_cents) {
          addToCart({
            serviceType,
            service_name: resolvedConfig.service_name || serviceType,
            amount_cents: resolvedConfig.amount_cents,
            description: resolvedConfig.service_name || serviceType,
            details: { ...formData },
          });
          navigate('/cart');
          return;
        }
      }

      // Navigate to thank you path if no payment
      if (thankYouPath) {
        navigate(thankYouPath);
      }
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
          <h2 className="text-3xl font-bold text-white text-center mb-8">{title}</h2>
          
          {!user && (
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-blue-300 text-sm mb-8">
              <p className="mb-3">You must create an account to request this service.</p>
              <Button onClick={() => base44.auth.redirectToLogin()} className="bg-blue-600 hover:bg-blue-700 text-white w-full">
                Create Account & Sign In
              </Button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 bg-[#161b22] border border-gray-800 rounded-xl p-8" disabled={!user}>
            {fields.map((field) => {
              const commonClass = "bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500";
              // Auto-fill from user data if field name matches
              const autoFilledValue = (() => {
                if (field.name === "full_name") return formData[field.name] || user?.full_name || "";
                if (field.name === "email") return formData[field.name] || user?.email || "";
                return formData[field.name] || "";
              })();

              if (field.type === "select") {
                return (
                  <Select key={field.name} value={formData[field.name] || ""} onValueChange={(v) => set(field.name, v)}>
                    <SelectTrigger className={commonClass}><SelectValue placeholder={field.placeholder} /></SelectTrigger>
                    <SelectContent>
                      {field.options.map(opt => (
                        <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                );
              }
              if (field.type === "textarea") {
                return (
                  <Textarea
                    key={field.name}
                    placeholder={field.placeholder}
                    className={`${commonClass} min-h-[120px]`}
                    value={autoFilledValue}
                    onChange={(e) => set(field.name, e.target.value)}
                    required={field.required}
                  />
                );
              }
              return (
                <Input
                  key={field.name}
                  type={field.type || "text"}
                  placeholder={field.placeholder}
                  className={commonClass}
                  value={autoFilledValue}
                  onChange={(e) => set(field.name, e.target.value)}
                  required={field.required}
                />
              );
            })}
            <Button type="submit" disabled={submitting} className={`w-full ${accentClass} text-white py-6 text-lg font-semibold`}>
              {submitting ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Submitting...</> : <>Submit <ArrowRight className="w-5 h-5 ml-2" /></>}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}