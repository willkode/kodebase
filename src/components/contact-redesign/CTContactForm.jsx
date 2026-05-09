import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, CheckCircle, Loader2 } from "lucide-react";
import { trackEvent } from "@/components/GoogleAnalytics";

export default function CTContactForm({
  formData,
  setFormData,
  submitted,
  submitting,
  onSubmit,
}) {
  const startedRef = useRef(false);

  const handleFieldFocus = (fieldName) => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent("form_start", {
      form_id: "contact_form",
      first_field: fieldName,
    });
  };

  const handleSubmitWithTracking = (e) => {
    trackEvent("form_submit", {
      form_id: "contact_form",
      subject: formData.subject || "",
    });
    onSubmit(e);
  };
  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="bg-[#161b22] border border-green-500/30 rounded-2xl p-10 text-center"
      >
        <div className="w-14 h-14 bg-green-500/15 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle className="w-7 h-7 text-green-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Message sent</h2>
        <p className="text-gray-400 text-sm">
          Thanks for reaching out — I'll get back to you within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      onSubmit={handleSubmitWithTracking}
      className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 md:p-8 space-y-5"
    >
      <div className="mb-2">
        <h2 className="text-xl font-bold text-white mb-1">Send a message</h2>
        <p className="text-sm text-gray-400">
          Tell me a bit about you and what you're working on.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-gray-300 mb-2 uppercase tracking-wider">
            Name
          </label>
          <Input
            type="text"
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            onFocus={() => handleFieldFocus("name")}
            className="bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500 focus:border-red-500"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-300 mb-2 uppercase tracking-wider">
            Email
          </label>
          <Input
            type="email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            onFocus={() => handleFieldFocus("email")}
            className="bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500 focus:border-red-500"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-300 mb-2 uppercase tracking-wider">
          Subject
        </label>
        <Input
          type="text"
          placeholder="What's this about?"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          onFocus={() => handleFieldFocus("subject")}
          className="bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500 focus:border-red-500"
          required
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-300 mb-2 uppercase tracking-wider">
          Message
        </label>
        <Textarea
          placeholder="Share a few details — goals, timeline, links, or questions."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          onFocus={() => handleFieldFocus("message")}
          className="bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500 focus:border-red-500 min-h-[150px]"
          required
        />
      </div>

      <Button
        type="submit"
        disabled={submitting}
        className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-base font-semibold rounded-lg disabled:opacity-50 transition-colors"
      >
        {submitting ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send className="w-5 h-5 mr-2" /> Send Message
          </>
        )}
      </Button>

      <p className="text-[11px] text-gray-500 text-center pt-1">
        By submitting, you agree to be contacted at the email address above.
      </p>
    </motion.form>
  );
}