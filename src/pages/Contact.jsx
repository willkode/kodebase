import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import SEO from '../components/SEO';
import { Mail, MessageSquare, Send, CheckCircle, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { trackEvent } from "@/components/GoogleAnalytics";
import { sendResendEmail } from "@/components/sendResendEmail";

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

    // Send email notification via Resend
    await sendResendEmail({
      to: "will@kodeagency.us",
      subject: `[Contact Form] ${formData.subject} — ${formData.name}`,
      body: `New contact form submission\n\nName: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`
    });

    // CRM auto-intake
    try {
      await base44.functions.invoke('crmIntake', {
        full_name: formData.name,
        email: formData.email,
        service_type: 'General Inquiry',
        source_page: 'Contact Page',
        lead_type: 'inquiry',
        urgency: 'low',
        notes: `Subject: ${formData.subject}\n\n${formData.message}`,
        form_data: formData,
      });
    } catch (err) {
      console.warn('CRM intake failed (non-blocking):', err);
    }

    trackEvent('generate_lead', {
      event_category: 'contact_form',
      service_type: 'General Inquiry',
    });

    setSubmitted(true);
    setSubmitting(false);
  };

  return (
    <div className="bg-[#0a0e17] min-h-screen">
      <SEO 
        title="Contact Us - KodeBase"
        description="Get in touch with KodeBase. Have questions or want to work together? We'd love to hear from you."
        pageName="Contact"
      />
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/10 rounded-full blur-[150px]"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 mb-6">
              <Mail className="w-4 h-4 text-red-400" />
              <span className="text-sm text-red-300">Get In Touch</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-white mb-4">
              Contact Us
            </h1>
            <p className="text-xl text-gray-400">
              Have a question or want to work together? Drop us a message.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {submitted ? (
              <div className="bg-[#1a2332] border border-green-500/30 rounded-2xl p-12 text-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-3">Message Sent!</h2>
                <p className="text-gray-400">Thanks for reaching out. We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#1a2332] border border-gray-800 rounded-2xl p-8 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                    <Input
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-[#0a0e17] border-gray-700 text-white placeholder-gray-500 focus:border-red-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-[#0a0e17] border-gray-700 text-white placeholder-gray-500 focus:border-red-500"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                  <Input
                    type="text"
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="bg-[#0a0e17] border-gray-700 text-white placeholder-gray-500 focus:border-red-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                  <Textarea
                    placeholder="Tell us more..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-[#0a0e17] border-gray-700 text-white placeholder-gray-500 focus:border-red-500 min-h-[150px]"
                    required
                  />
                </div>
                
                <Button 
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#01091d] hover:bg-[#0a1a3a] dark:bg-gradient-to-r dark:from-red-600 dark:to-red-700 dark:hover:from-red-700 dark:hover:to-red-800 text-white py-6 text-lg font-semibold rounded-lg disabled:opacity-50"
                >
                  {submitting ? (
                    <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Sending...</>
                  ) : (
                    <><Send className="w-5 h-5 mr-2" /> Send Message</>
                  )}
                </Button>
              </form>
            )}

            <div className="mt-12 grid md:grid-cols-2 gap-6">
              <div className="bg-[#1a2332] border border-gray-800 rounded-xl p-6 text-center">
                <Mail className="w-8 h-8 text-red-400 mx-auto mb-3" />
                <h3 className="text-white font-semibold mb-1">Email</h3>
                <p className="text-gray-400">Willhb86@gmail.com</p>
              </div>
              <div className="bg-[#1a2332] border border-gray-800 rounded-xl p-6 text-center">
                <MessageSquare className="w-8 h-8 text-red-400 mx-auto mb-3" />
                <h3 className="text-white font-semibold mb-1">Discord</h3>
                <p className="text-gray-400">Join our community</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}