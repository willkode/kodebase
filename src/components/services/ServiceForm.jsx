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

export default function ServiceForm({ title, fields, serviceType, thankYouPath, accentClass = "bg-red-600 hover:bg-red-700", stripeConfig, bookingPath, twoColumn = false, subtitle }) {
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

  // Inquiry-only forms (no Stripe/cart) can be submitted by guests.
  // Paid forms still require an account so the order ties to a real user.
  const requiresAccount = !!stripeConfig;

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user && requiresAccount) {
      localStorage.setItem('pendingCheckout', JSON.stringify(formData));
      base44.auth.redirectToLogin(window.location.pathname);
      return;
    }

    setSubmitting(true);

    try {
      // Resolve auto-filled values (name/email fall back to logged-in user)
      const resolvedFullName = formData.full_name || formData.name || user?.full_name || '';
      const resolvedEmail = formData.email || user?.email || '';
      const resolvedFormData = { ...formData, full_name: resolvedFullName, email: resolvedEmail };

      const bodyLines = fields.map(f => `${f.label || f.name}: ${resolvedFormData[f.name] || "—"}`).join("\n");

      // 1. Email notification FIRST — this is the safety net so submissions are never lost
      try {
        await sendResendEmail({
          to: "iamwillkode@gmail.com",
          subject: `[${serviceType}] New Request — ${resolvedFullName || "Unknown"}`,
          body: `Service: ${serviceType}\n\n${bodyLines}`
        });
      } catch (emailErr) {
        console.warn('Email notification failed (non-blocking):', emailErr);
      }

      // 2. CRM auto-intake — retry once after 2s if it fails, then give up (non-blocking)
      const crmPayload = {
        full_name: resolvedFullName,
        email: resolvedEmail,
        phone: formData.phone || '',
        company_name: formData.company_name || '',
        service_type: serviceType,
        source_page: serviceType,
        lead_type: 'inquiry',
        urgency: formData.urgency === 'asap' || formData.timeline === 'asap' ? 'high'
               : formData.urgency === 'this-week' || formData.timeline === '1-2-weeks' ? 'medium'
               : 'low',
        notes: formData.problem_summary || formData.issue_summary || formData.project_description || formData.biggest_security_concern || formData.notes || '',
        form_data: resolvedFormData,
      };
      try {
        await base44.functions.invoke('crmIntake', crmPayload);
      } catch (crmErr) {
        console.warn('CRM intake failed, retrying in 2s:', crmErr);
        await new Promise(r => setTimeout(r, 2000));
        try {
          await base44.functions.invoke('crmIntake', crmPayload);
        } catch (retryErr) {
          console.warn('CRM intake retry also failed (non-blocking):', retryErr);
        }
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

  const containerWidth = twoColumn ? "max-w-4xl" : "max-w-xl";
  const inputSize = twoColumn ? "h-14 px-5 text-base" : "";
  const textareaSize = twoColumn ? "min-h-[160px] px-5 py-4 text-base" : "min-h-[120px]";
  const formPadding = twoColumn ? "p-8 md:p-10" : "p-8";
  const gridClass = twoColumn ? "grid grid-cols-1 md:grid-cols-2 gap-5" : "space-y-4";

  return (
    <section className="py-20" id="form">
      <div className="container mx-auto px-6">
        <div className={`${containerWidth} mx-auto`}>
          <h2 className="text-3xl font-bold text-white text-center mb-3">{title}</h2>
          {subtitle && <p className="text-gray-400 text-center mb-8 max-w-2xl mx-auto">{subtitle}</p>}
          {!subtitle && <div className="mb-8" />}

          {!user && requiresAccount && (
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-blue-300 text-sm mb-8">
              <p className="mb-3">You must create an account to request this service.</p>
              <Button onClick={() => base44.auth.redirectToLogin()} className="bg-blue-600 hover:bg-blue-700 text-white w-full">
                Create Account & Sign In
              </Button>
            </div>
          )}

          <form onSubmit={handleSubmit} className={`bg-[#161b22] border border-gray-800 rounded-xl ${formPadding}`} disabled={requiresAccount && !user}>
            <div className={gridClass}>
              {fields.map((field) => {
                const commonClass = `bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500 ${inputSize}`;
                const spanClass = twoColumn && (field.fullWidth || field.type === "textarea") ? "md:col-span-2" : "";
                // Auto-fill from user data if field name matches
                const autoFilledValue = (() => {
                  if (field.name === "full_name") return formData[field.name] || user?.full_name || "";
                  if (field.name === "email") return formData[field.name] || user?.email || "";
                  return formData[field.name] || "";
                })();

                const wrapperClass = twoColumn ? spanClass : "";
                const fieldEl = (() => {
                  if (field.type === "select") {
                    return (
                      <Select value={formData[field.name] || ""} onValueChange={(v) => set(field.name, v)}>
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
                        placeholder={field.placeholder}
                        className={`bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500 ${textareaSize}`}
                        value={autoFilledValue}
                        onChange={(e) => set(field.name, e.target.value)}
                        required={field.required}
                      />
                    );
                  }
                  return (
                    <Input
                      type={field.type || "text"}
                      placeholder={field.placeholder}
                      className={commonClass}
                      value={autoFilledValue}
                      onChange={(e) => set(field.name, e.target.value)}
                      required={field.required}
                    />
                  );
                })();

                return twoColumn ? (
                  <div key={field.name} className={wrapperClass}>
                    {field.label && <label className="block text-sm font-medium text-gray-300 mb-2">{field.label}{field.required && <span className="text-red-400 ml-1">*</span>}</label>}
                    {fieldEl}
                  </div>
                ) : (
                  <React.Fragment key={field.name}>{fieldEl}</React.Fragment>
                );
              })}
            </div>
            <Button type="submit" disabled={submitting} className={`w-full mt-6 ${accentClass} text-white py-6 text-lg font-semibold`}>
              {submitting ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Submitting...</> : <>Submit <ArrowRight className="w-5 h-5 ml-2" /></>}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}