import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Loader2, AlertCircle } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useNavigate } from "react-router-dom";

const planHours = { "kodecare-10": 10, "kodecare-20": 20, "kodecare-40": 40 };

export default function KodeCareOrderForm({ availableHours, onOrderPlaced }) {
  const [formData, setFormData] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const set = (key, val) => setFormData(prev => ({ ...prev, [key]: val }));

  const selectedHours = planHours[formData.plan] || 0;
  const canOrder = availableHours >= selectedHours && selectedHours > 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canOrder) return;
    setSubmitting(true);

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
      status: "pending",
    });

    await base44.integrations.Core.SendEmail({
      to: "will@kodeagency.us",
      subject: `[KodeCare Order] ${formData.plan} — ${formData.full_name}`,
      body: `New KodeCare Order\n\nName: ${formData.full_name}\nEmail: ${formData.email}\nCompany: ${formData.company_name || "—"}\nWebsite: ${formData.website || "—"}\nPlan: ${formData.plan}\nHours: ${selectedHours}\nMonthly Needs: ${formData.monthly_needs || "—"}\nHelp Type: ${formData.help_type || "—"}\nDetails: ${formData.details || "—"}`
    });

    if (onOrderPlaced) onOrderPlaced(selectedHours);
    setSubmitting(false);
    navigate("/services/thank-you/inquiry");
  };

  const commonClass = "bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500";

  return (
    <section className="py-20" id="form">
      <div className="container mx-auto px-6">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-8">Place a KodeCare Order</h2>
          <form onSubmit={handleSubmit} className="space-y-4 bg-[#161b22] border border-gray-800 rounded-xl p-8">
            <Input placeholder="Name" className={commonClass} value={formData.full_name || ""} onChange={(e) => set("full_name", e.target.value)} required />
            <Input type="email" placeholder="Email" className={commonClass} value={formData.email || ""} onChange={(e) => set("email", e.target.value)} required />
            <Input placeholder="Company Name" className={commonClass} value={formData.company_name || ""} onChange={(e) => set("company_name", e.target.value)} />
            <Input placeholder="Website" className={commonClass} value={formData.website || ""} onChange={(e) => set("website", e.target.value)} />
            <Input placeholder="Monthly Support Needs" className={commonClass} value={formData.monthly_needs || ""} onChange={(e) => set("monthly_needs", e.target.value)} />
            <Textarea placeholder="What kind of help do you need?" className={`${commonClass} min-h-[100px]`} value={formData.help_type || ""} onChange={(e) => set("help_type", e.target.value)} />

            <Select value={formData.plan || ""} onValueChange={(v) => set("plan", v)}>
              <SelectTrigger className={commonClass}><SelectValue placeholder="Select Plan" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="kodecare-10" disabled={availableHours < 10}>KodeCare 10 — $500/mo (10 hrs){availableHours < 10 ? " — Sold Out" : ""}</SelectItem>
                <SelectItem value="kodecare-20" disabled={availableHours < 20}>KodeCare 20 — $1,000/mo (20 hrs){availableHours < 20 ? " — Sold Out" : ""}</SelectItem>
                <SelectItem value="kodecare-40" disabled={availableHours < 40}>KodeCare 40 — $2,000/mo (40 hrs){availableHours < 40 ? " — Sold Out" : ""}</SelectItem>
              </SelectContent>
            </Select>

            {formData.plan && !canOrder && (
              <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>Not enough hours available for this plan. Only {availableHours} hours remain this month.</span>
              </div>
            )}

            <Textarea placeholder="Additional Details" className={`${commonClass} min-h-[80px]`} value={formData.details || ""} onChange={(e) => set("details", e.target.value)} />

            <Button
              type="submit"
              disabled={submitting || !canOrder || !formData.plan}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-lg font-semibold disabled:opacity-50"
            >
              {submitting ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Placing Order...</> : <>Place Order <ArrowRight className="w-5 h-5 ml-2" /></>}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}