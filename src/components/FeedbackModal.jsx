import React, { useState } from 'react';
import { MessageSquarePlus, X, Loader2, CheckCircle2, Upload, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';

const TYPES = ['Bug Report', 'Feature Request', 'General Feedback', 'UI / UX Issue', 'Performance Issue', 'Other'];
const PRIORITIES = ['Low', 'Medium', 'High'];

function getDeviceContext() {
  const w = window.innerWidth;
  const type = w < 768 ? 'Mobile' : w < 1024 ? 'Tablet' : 'Desktop';
  return `${type} (${w}x${window.innerHeight})`;
}

function getAppContext() {
  return navigator.userAgent.slice(0, 150);
}

export default function FeedbackModal({ user }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    subject: '',
    feedback_type: 'General Feedback',
    message: '',
    priority: 'Medium',
    attachment: '',
  });
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    set('attachment', file_url);
    setUploading(false);
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    await base44.entities.Feedback.create({
      ...form,
      submitted_by: user?.id || '',
      submitted_by_name: user?.full_name || '',
      submitted_by_email: user?.email || '',
      page_context: window.location.href,
      device_context: getDeviceContext(),
      app_context: getAppContext(),
      status: 'New',
    });
    setLoading(false);
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setOpen(false);
      setForm({ subject: '', feedback_type: 'General Feedback', message: '', priority: 'Medium', attachment: '' });
    }, 2500);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-3 rounded-full shadow-lg shadow-red-500/30 transition-colors"
        aria-label="Send Feedback"
      >
        <MessageSquarePlus className="w-4 h-4" />
        <span className="hidden sm:inline">Feedback</span>
      </button>

      {/* Modal Overlay */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[#111827] border border-gray-700 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-800">
              <div className="flex items-center gap-2">
                <MessageSquarePlus className="w-5 h-5 text-red-400" />
                <h2 className="text-lg font-bold text-white">Send Feedback</h2>
              </div>
              <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-white transition-colors p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {success ? (
              <div className="p-10 text-center">
                <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-3" />
                <h3 className="text-white font-bold text-lg mb-1">Thank you!</h3>
                <p className="text-gray-400 text-sm">Your feedback has been submitted.</p>
              </div>
            ) : (
              <div className="p-5 space-y-4">
                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Subject <span className="text-red-400">*</span></label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={e => set('subject', e.target.value)}
                    placeholder="Brief summary..."
                    className="w-full bg-[#1a2332] border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
                  />
                  {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject}</p>}
                </div>

                {/* Type + Priority row */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Type</label>
                    <div className="relative">
                      <select
                        value={form.feedback_type}
                        onChange={e => set('feedback_type', e.target.value)}
                        className="w-full appearance-none bg-[#1a2332] border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 pr-8"
                      >
                        {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Priority</label>
                    <div className="relative">
                      <select
                        value={form.priority}
                        onChange={e => set('priority', e.target.value)}
                        className="w-full appearance-none bg-[#1a2332] border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 pr-8"
                      >
                        {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Message <span className="text-red-400">*</span></label>
                  <textarea
                    value={form.message}
                    onChange={e => set('message', e.target.value)}
                    placeholder="Tell us what you experienced or what you'd like to see..."
                    rows={4}
                    className="w-full bg-[#1a2332] border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500 resize-none"
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                </div>

                {/* File Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Screenshot / File (optional)</label>
                  {form.attachment ? (
                    <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-lg p-2.5">
                      <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                      <span className="text-xs text-green-300 truncate">File attached</span>
                      <button onClick={() => set('attachment', '')} className="ml-auto text-gray-400 hover:text-white"><X className="w-3 h-3" /></button>
                    </div>
                  ) : (
                    <label className="flex items-center gap-2 bg-[#1a2332] border border-gray-700 border-dashed rounded-lg p-3 cursor-pointer hover:border-gray-600 transition-colors">
                      {uploading ? <Loader2 className="w-4 h-4 text-gray-400 animate-spin" /> : <Upload className="w-4 h-4 text-gray-400" />}
                      <span className="text-sm text-gray-500">{uploading ? 'Uploading...' : 'Upload file'}</span>
                      <input type="file" className="hidden" onChange={handleFileUpload} accept="image/*,.pdf,.txt" />
                    </label>
                  )}
                </div>

                {/* Context info (read-only preview) */}
                <div className="bg-[#0d1117] rounded-lg p-3 text-xs text-gray-500 space-y-1">
                  <p><span className="text-gray-400">Page:</span> {window.location.pathname}</p>
                  {user && <p><span className="text-gray-400">User:</span> {user.email}</p>}
                </div>

                <Button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-2.5 font-semibold"
                >
                  {loading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Submitting...</> : 'Submit Feedback'}
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}