import React, { useState } from 'react';
import SEO from '../components/SEO';
import { base44 } from "@/api/base44Client";
import { trackEvent } from "@/components/GoogleAnalytics";
import { sendResendEmail } from "@/components/sendResendEmail";

import CTHero from "@/components/contact-redesign/CTHero";
import CTContactForm from "@/components/contact-redesign/CTContactForm";
import CTContactMethods from "@/components/contact-redesign/CTContactMethods";
import CTWhyReachOut from "@/components/contact-redesign/CTWhyReachOut";
import CTFAQ from "@/components/contact-redesign/CTFAQ";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Send email notification via Resend
      await sendResendEmail({
        to: "iamwillkode@gmail.com",
        subject: `[Contact Form] ${formData.subject} — ${formData.name}`,
        body: `New contact form submission\n\nName: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`
      });

      // CRM auto-intake — retry once after 2s if it fails
      const crmPayload = {
        full_name: formData.name,
        email: formData.email,
        service_type: 'General Inquiry',
        source_page: 'Contact Page',
        lead_type: 'inquiry',
        urgency: 'low',
        notes: `Subject: ${formData.subject}\n\n${formData.message}`,
        form_data: formData,
      };
      try {
        await base44.functions.invoke('crmIntake', crmPayload);
      } catch (err) {
        console.warn('CRM intake failed, retrying in 2s:', err);
        await new Promise(r => setTimeout(r, 2000));
        try {
          await base44.functions.invoke('crmIntake', crmPayload);
        } catch (retryErr) {
          console.warn('CRM intake retry also failed (non-blocking):', retryErr);
        }
      }

      trackEvent('generate_lead', {
        event_category: 'contact_form',
        service_type: 'General Inquiry',
      });

      setSubmitted(true);
    } catch (err) {
      trackEvent('form_submit_error', {
        form_id: 'contact_form',
        error_message: String(err?.message || err || 'unknown'),
      });
      console.error('Contact form submission failed:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#0a0e17] min-h-screen">
      <SEO
        title="Contact Will Kode — Let's Talk About Your Project"
        description="Get in touch with Will Kode at KodeBase. Custom builds, rescue work, AI prompt systems, and security audits. Replies within 24 hours."
        pageName="Contact"
      />

      <CTHero />

      <section className="border-b border-gray-800/50">
        <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">
            <div className="lg:col-span-3">
              <CTContactForm
                formData={formData}
                setFormData={setFormData}
                submitted={submitted}
                submitting={submitting}
                onSubmit={handleSubmit}
              />
            </div>
            <div className="lg:col-span-2">
              <CTContactMethods />
            </div>
          </div>
        </div>
      </section>

      <CTWhyReachOut />
      <CTFAQ />
    </div>
  );
}