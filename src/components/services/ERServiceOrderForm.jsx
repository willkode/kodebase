import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Loader2, FileText, Wrench } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useNavigate } from "react-router-dom";
import { trackEvent } from "@/components/GoogleAnalytics";
import { sendResendEmail } from "@/components/sendResendEmail";
import { useCart } from "@/components/useCart";

const auditPlans = [
  { id: "audit", name: "Audit Only", price: 5000, label: "Audit Only ($50)", icon: FileText },
  { id: "audit-fix", name: "Audit + Fix", price: 12500, label: "Audit + Fix ($125)", icon: Wrench },
];

export default function ERServiceOrderForm() {
  const [selectedPlan, setSelectedPlan] = useState(null);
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
      } catch (err) {
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    };
    checkAuth();
  }, []);

  const handleSubmitDetails = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Create audit booking
      await base44.entities.ServiceInquiry.create({
        full_name: formData.full_name,
        email: formData.email,
        app_name: formData.app_name || "",
        app_url: formData.app_url || "",
        platform: formData.platform || "",
        service_type: "ER Service",
        service_package: selectedPlan,
        issue_summary: formData.issue_summary || "",
        focus_area: formData.focus_area || "",
        has_test_login: formData.has_test_login || "",
        screenshots_or_notes: formData.screenshots_or_notes || "",
        status: "pending",
      });

      // Send confirmation email to user
      await sendResendEmail({
        to: formData.email,
        subject: `ER Service Audit Booked! 🚀`,
        body: `Hi ${formData.full_name}!\n\nYour ER Service audit is confirmed!\n\nPackage: ${selectedPlan === "audit" ? "Audit Only" : "Audit + Fix"}\nApp: ${formData.app_name || "—"}\n\nI'll review your app and send a detailed report within 24-48 hours.\n\nSee you soon!\n- Will`
      });

      await sendResendEmail({
        to: "will@kodeagency.us",
        subject: `[ER Service] New Audit Booking — ${formData.full_name}`,
        body: `New ER Service booking!\n\nName: ${formData.full_name}\nEmail: ${formData.email}\nPackage: ${selectedPlan}\nApp: ${formData.app_name || "—"}\nURL: ${formData.app_url || "—"}\nIssues: ${formData.issue_summary || "—"}\nTest Login: ${formData.has_test_login || "—"}`
      });

      trackEvent('purchase', {
        event_category: 'service_order',
        service_type: 'ER Service',
        package: selectedPlan,
      });

      // CRM intake
      const priceMap = { "audit": 50, "audit-fix": 125 };
      base44.functions.invoke('crmIntake', {
        full_name: formData.full_name || '',
        email: formData.email || '',
        service_type: 'ER Service',
        source_page: 'ER Service',
        lead_type: 'booking',
        estimated_value: priceMap[selectedPlan] || 0,
        urgency: 'normal',
        notes: formData.issue_summary || '',
        form_data: formData,
      }).catch(e => console.warn('CRM intake failed:', e));

      navigate(`/services/er-service#form`);
    } catch (err) {
      console.error('Booking error:', err);
      alert('Error booking audit. Please try again.');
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
          <h2 className="text-3xl font-bold text-white text-center mb-2">Request an Audit</h2>
          <p className="text-gray-400 text-center text-sm mb-10">Choose your package and book your audit.</p>
          
          {!user && (
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-blue-300 text-sm mb-8">
              <p className="mb-3">You must create an account to book an audit.</p>
              <Button onClick={() => base44.auth.redirectToLogin()} className="bg-blue-600 hover:bg-blue-700 text-white w-full">
                Create Account & Sign In
              </Button>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {auditPlans.map(plan => {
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
                  <p className="text-3xl font-bold text-white mb-1">${(plan.price / 100).toFixed(0)}</p>
                  <p className="text-xs text-gray-400 mb-6">one-time</p>
                  <Button
                    onClick={() => {
                      setSelectedPlan(plan.id);
                      addToCart({
                        serviceType: 'er-service',
                        service_name: `ER Service — ${plan.name}`,
                        amount_cents: plan.price,
                        description: plan.name,
                        details: { type: plan.id, price: `$${(plan.price / 100).toFixed(2)}` },
                      });
                      navigate('/cart');
                    }}
                    disabled={submitting && isSelected}
                    className="w-full bg-red-600 hover:bg-red-700 text-white py-3 font-semibold"
                  >
                    Add to Cart
                  </Button>
                </div>
              );
            })}
          </div>

          <form onSubmit={handleSubmitDetails} className="space-y-4 bg-[#161b22] border border-gray-800 rounded-xl p-8">
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="Full Name *" className={inputClass} value={formData.full_name || user?.full_name || ""} onChange={(e) => set("full_name", e.target.value)} required />
              <Input type="email" placeholder="Email Address *" className={inputClass} value={formData.email || user?.email || ""} onChange={(e) => set("email", e.target.value)} required />
            </div>

            <Input placeholder="App Name *" className={inputClass} value={formData.app_name || ""} onChange={(e) => set("app_name", e.target.value)} required />
            
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="App URL *" className={inputClass} value={formData.app_url || ""} onChange={(e) => set("app_url", e.target.value)} required />
              <Input placeholder="Platform (Base44, etc.)" className={inputClass} value={formData.platform || ""} onChange={(e) => set("platform", e.target.value)} />
            </div>

            <Textarea placeholder="Describe known issues or what feels off *" className={`${inputClass} min-h-[100px]`} value={formData.issue_summary || ""} onChange={(e) => set("issue_summary", e.target.value)} required />

            <Input placeholder="Any specific focus area? (e.g. security, UI, performance)" className={inputClass} value={formData.focus_area || ""} onChange={(e) => set("focus_area", e.target.value)} />

            <Select value={formData.has_test_login || ""} onValueChange={(v) => set("has_test_login", v)}>
              <SelectTrigger className={inputClass}><SelectValue placeholder="Can you provide test login?" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
                <SelectItem value="maybe">Maybe — need to discuss</SelectItem>
              </SelectContent>
            </Select>

            <Textarea placeholder="Screenshots, links, or additional notes" className={`${inputClass} min-h-[80px]`} value={formData.screenshots_or_notes || ""} onChange={(e) => set("screenshots_or_notes", e.target.value)} />

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setSelectedPlan(null);
                  setFormData({});
                }}
                className="flex-1"
                disabled={submitting}
              >
                Clear
              </Button>
              <Button
                type="submit"
                disabled={submitting || !selectedPlan}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-6 text-lg font-semibold disabled:opacity-50"
              >
                {submitting ? (
                  <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Processing...</>
                ) : (
                  <><ArrowRight className="w-5 h-5 mr-2" /> Submit & Proceed</>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}