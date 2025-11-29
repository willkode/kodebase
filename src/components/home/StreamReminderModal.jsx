import React, { useState } from 'react';
import { X, Play, Bell, CheckCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function StreamReminderModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setEmail('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="relative bg-[#1a2332] border border-gray-700/50 rounded-2xl max-w-lg w-full p-8 shadow-2xl">
        {/* Close button */}
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {!submitted ? (
          <>
            {/* Lesson Image */}
            <div className="mb-6 -mx-8 -mt-8">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/0965bf764_Gemini_Generated_Image_el5plcel5plcel5p.png"
                alt="Lesson #1 - Fundamentals of Vibe Coding"
                className="w-full rounded-t-2xl"
              />
            </div>

            {/* Subscribe form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Get notified when we go live:</label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-[#0f1923] border-gray-700 text-white placeholder-gray-500 h-12"
                  required
                />
              </div>
              <Button 
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white h-12 font-semibold"
              >
                <Bell className="w-4 h-4 mr-2" />
                Set Reminder
              </Button>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">You're on the list!</h3>
            <p className="text-gray-400 mb-6">
              We'll send you a reminder before "Fundamentals of Vibe Coding" goes live.
            </p>
            <Button 
              onClick={handleClose}
              className="bg-red-600 hover:bg-red-700 text-white px-8"
            >
              Got it!
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}