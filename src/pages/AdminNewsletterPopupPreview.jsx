import React, { useState } from 'react';
import NewsletterPopup from '@/components/NewsletterPopup';
import { Button } from '@/components/ui/button';
import { Mail } from 'lucide-react';
import NoIndex from '@/components/seo/NoIndex';

export default function AdminNewsletterPopupPreview() {
  const [previewKey, setPreviewKey] = useState(0);

  return (
    <div className="bg-[#0a0e17] min-h-screen py-12">
      <NoIndex />
      <div className="container mx-auto px-6">
        <div className="bg-[#161b22] border border-gray-800 rounded-xl p-6 max-w-3xl">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
              <Mail className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Newsletter Popup Preview</h1>
              <p className="text-gray-400 text-sm mt-1">
                Preview the newsletter popup without affecting visitor popup settings.
              </p>
            </div>
          </div>

          <Button
            onClick={() => setPreviewKey((key) => key + 1)}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            Reopen Popup Preview
          </Button>
        </div>
      </div>

      <NewsletterPopup key={previewKey} forceOpen previewMode />
    </div>
  );
}