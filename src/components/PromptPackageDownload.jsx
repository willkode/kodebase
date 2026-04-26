import React, { useEffect, useState } from 'react';
import { Loader2, Download, AlertCircle, CheckCircle2, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';

// Renders a download panel for prompt package PDFs after a successful payment.
// Used on the PaymentSuccess page when the paid order is a Prompt Package.
//
// Props:
//   serviceOrderId: string  — ID of the paid ServiceOrder
//   isSetup?: boolean       — true when buyer chose done-for-you setup (no PDF)
export default function PromptPackageDownload({ serviceOrderId, isSetup = false }) {
  const [loading, setLoading] = useState(false);
  const [downloads, setDownloads] = useState(null);
  const [error, setError] = useState(null);

  const fetchDownloads = async () => {
    if (!serviceOrderId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await base44.functions.invoke('getPromptPackageDownload', {
        service_order_id: serviceOrderId,
      });
      const data = res?.data || {};
      if (data.downloads?.length) {
        setDownloads(data.downloads);
      } else if (data.error) {
        setError(data.error);
      } else {
        setError('No downloads available yet.');
      }
    } catch (err) {
      const msg = err?.response?.data?.error || err?.message || 'Could not fetch your download right now.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isSetup) fetchDownloads();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serviceOrderId, isSetup]);

  // Done-for-you setup — no PDF. Prompt buyer to book an onboarding call.
  if (isSetup) {
    return (
      <div className="bg-[#0d1117] border border-blue-500/30 rounded-lg p-5 text-left">
        <div className="flex items-start gap-3 mb-4">
          <Wrench className="w-5 h-5 text-blue-300 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-white font-semibold mb-1">Done-For-You Setup Confirmed</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              You're all set. The next step is booking a quick onboarding call so I can get access to your
              Base44 app and install your prompt package directly into it.
            </p>
          </div>
        </div>
        <a href={`/book/onboarding?order_id=${serviceOrderId}`}>
          <Button className="w-full bg-red-600 hover:bg-red-700 text-white justify-center font-semibold">
            Book Your Onboarding Call
          </Button>
        </a>
        <p className="text-xs text-gray-500 text-center mt-2">
          Pick a time that works for you — I'll handle the install on the call.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[#0d1117] border border-green-500/30 rounded-lg p-5 text-left">
      <div className="flex items-start gap-3 mb-4">
        <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="text-white font-semibold mb-1">Your Prompt Package PDF</h3>
          <p className="text-gray-400 text-sm">
            Click below to download your prompts. You can also re-download anytime from the link in your confirmation email.
          </p>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-6 text-gray-400 text-sm">
          <Loader2 className="w-4 h-4 animate-spin mr-2" />
          Preparing your download...
        </div>
      )}

      {error && !loading && (
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-md p-3 text-yellow-200 text-sm flex items-start gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p>{error}</p>
            <button
              type="button"
              onClick={fetchDownloads}
              className="mt-2 underline text-yellow-100 hover:text-white"
            >
              Try again
            </button>
          </div>
        </div>
      )}

      {downloads && downloads.length > 0 && !loading && (
        <div className="space-y-2">
          {downloads.map((d) => (
            <a
              key={d.slug}
              href={d.url}
              target="_blank"
              rel="noopener noreferrer"
              download={d.filename}
            >
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white justify-start">
                <Download className="w-4 h-4 mr-2" />
                Download {d.name} (PDF)
              </Button>
            </a>
          ))}
          <p className="text-xs text-gray-500 mt-2">
            Download links expire after 5 minutes. Click "Try again" if a link expires.
          </p>
          <button
            type="button"
            onClick={fetchDownloads}
            className="text-xs text-gray-400 hover:text-white underline mt-1"
          >
            Refresh download links
          </button>
        </div>
      )}
    </div>
  );
}