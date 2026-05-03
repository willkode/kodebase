import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, Calendar as CalendarIcon, CheckCircle2, AlertCircle, Video, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import SEO from '@/components/SEO';

const TZ = 'America/Chicago';

function formatDayLabel(d) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: TZ, weekday: 'short', month: 'short', day: 'numeric',
  }).format(d);
}
function formatTimeLabel(d) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: TZ, hour: 'numeric', minute: '2-digit',
  }).format(d);
}
function dayKey(d) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(d); // YYYY-MM-DD in CT
}

export default function BookOnboarding() {
  const navigate = useNavigate();
  const params = new URLSearchParams(window.location.search);
  const orderId = params.get('order_id');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [slots, setSlots] = useState([]);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    if (!orderId) {
      setError('Missing order. Open this page from your payment confirmation.');
      setLoading(false);
      return;
    }
    (async () => {
      try {
        const authed = await base44.auth.isAuthenticated();
        if (!authed) {
          base44.auth.redirectToLogin();
          return;
        }
        const res = await base44.functions.invoke('getOnboardingSlots', { service_order_id: orderId });
        const data = res?.data || {};
        if (data.error) {
          setError(data.error);
        } else {
          setSlots((data.slots || []).map((s) => ({ start: new Date(s.start), end: new Date(s.end) })));
        }
      } catch (err) {
        const msg = err?.response?.data?.error || err?.message || 'Could not load available times.';
        setError(msg);
      } finally {
        setLoading(false);
      }
    })();
  }, [orderId]);

  const slotsByDay = useMemo(() => {
    const map = new Map();
    for (const s of slots) {
      const key = dayKey(s.start);
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(s);
    }
    return map;
  }, [slots]);

  const dayList = useMemo(() => Array.from(slotsByDay.keys()).sort(), [slotsByDay]);

  useEffect(() => {
    if (!selectedDay && dayList.length > 0) setSelectedDay(dayList[0]);
  }, [dayList, selectedDay]);

  const handleConfirm = async () => {
    if (!selectedSlot) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await base44.functions.invoke('createOnboardingBooking', {
        service_order_id: orderId,
        start_time: selectedSlot.start.toISOString(),
        end_time: selectedSlot.end.toISOString(),
        notes,
      });
      const data = res?.data || {};
      if (data.error) {
        setError(data.error);
      } else {
        setConfirmation({
          start: selectedSlot.start,
          end: selectedSlot.end,
          meetLink: data.meet_link || '',
        });
      }
    } catch (err) {
      const msg = err?.response?.data?.error || err?.message || 'Could not book the call. Please try again.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO pageName="BookOnboarding" title="Book Your Onboarding Call" />
      <div className="min-h-screen bg-white text-slate-900 dark:bg-[#0a0e17] dark:text-white pt-12 pb-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 dark:text-gray-400 dark:hover:text-white transition-colors mb-6 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold flex items-center gap-3 mb-2">
              <CalendarIcon className="w-7 h-7 text-red-600 dark:text-red-500" />
              Book Your Onboarding Call
            </h1>
            <p className="text-slate-600 dark:text-gray-400">
              Pick a 30-minute time that works for you. I'll use this call to get access to your Base44 app and install your prompt package. Times shown in <span className="text-slate-900 dark:text-white font-medium">Central Time</span>.
            </p>
          </div>

          {confirmation ? (
            <div className="bg-white dark:bg-[#111827] border border-green-500/40 dark:border-green-500/30 rounded-xl p-6 shadow-sm dark:shadow-none">
              <div className="flex items-start gap-3 mb-4">
                <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-1">You're booked!</h2>
                  <p className="text-slate-600 dark:text-gray-300 text-sm">
                    {formatDayLabel(confirmation.start)} at {formatTimeLabel(confirmation.start)} CT
                  </p>
                </div>
              </div>
              {confirmation.meetLink && (
                <a href={confirmation.meetLink} target="_blank" rel="noopener noreferrer">
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold mb-3">
                    <Video className="w-4 h-4 mr-2" />
                    Join Google Meet
                  </Button>
                </a>
              )}
              <p className="text-xs text-slate-500 dark:text-gray-500">
                A calendar invite has been sent to your email. Reply to that email if you need to reschedule.
              </p>
            </div>
          ) : (
            <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 rounded-xl p-6 shadow-sm dark:shadow-none">
              {loading && (
                <div className="flex items-center justify-center py-10 text-slate-600 dark:text-gray-400 text-sm">
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  Loading available times...
                </div>
              )}

              {!loading && error && (
                <div className="bg-yellow-50 border border-yellow-300 dark:bg-yellow-500/10 dark:border-yellow-500/20 rounded-md p-4 text-yellow-800 dark:text-yellow-200 text-sm flex items-start gap-2 mb-4">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <p>{error}</p>
                </div>
              )}

              {!loading && !error && dayList.length === 0 && (
                <p className="text-slate-600 dark:text-gray-400 text-sm">
                  No available times in the next two weeks. Reply to your confirmation email and we'll coordinate manually.
                </p>
              )}

              {!loading && dayList.length > 0 && (
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Day list */}
                  <div>
                    <h3 className="text-sm font-semibold text-slate-700 dark:text-gray-300 uppercase tracking-wider mb-3">Choose a day</h3>
                    <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                      {dayList.map((key) => {
                        const sample = slotsByDay.get(key)[0].start;
                        const active = key === selectedDay;
                        return (
                          <button
                            key={key}
                            onClick={() => { setSelectedDay(key); setSelectedSlot(null); }}
                            className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                              active
                                ? 'bg-red-600 border-red-500 text-white'
                                : 'bg-white border-slate-200 text-slate-800 hover:border-slate-400 dark:bg-[#0d1117] dark:border-gray-800 dark:text-gray-200 dark:hover:border-gray-600'
                            }`}
                          >
                            <div className="font-semibold">{formatDayLabel(sample)}</div>
                            <div className={`text-xs ${active ? 'text-red-100' : 'text-slate-500 dark:text-gray-500'}`}>
                              {slotsByDay.get(key).length} times available
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time list */}
                  <div>
                    <h3 className="text-sm font-semibold text-slate-700 dark:text-gray-300 uppercase tracking-wider mb-3">Choose a time</h3>
                    {selectedDay && (
                      <div className="grid grid-cols-2 gap-2 max-h-[420px] overflow-y-auto pr-1">
                        {slotsByDay.get(selectedDay).map((s) => {
                          const key = s.start.toISOString();
                          const active = selectedSlot && selectedSlot.start.toISOString() === key;
                          return (
                            <button
                              key={key}
                              onClick={() => setSelectedSlot(s)}
                              className={`px-3 py-2 rounded-lg border text-sm transition-colors ${
                                active
                                  ? 'bg-red-600 border-red-500 text-white'
                                  : 'bg-white border-slate-200 text-slate-800 hover:border-slate-400 dark:bg-[#0d1117] dark:border-gray-800 dark:text-gray-200 dark:hover:border-gray-600'
                              }`}
                            >
                              {formatTimeLabel(s.start)}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {!loading && selectedSlot && (
                <div className="mt-6 pt-6 border-t border-slate-200 dark:border-gray-800">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-gray-300 mb-2">
                    Anything I should know before the call? <span className="text-slate-500 dark:text-gray-500 font-normal">(optional)</span>
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    placeholder="App URL, what you're trying to accomplish, etc."
                    className="w-full bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 dark:bg-[#0d1117] dark:border-gray-700 dark:text-white dark:placeholder:text-gray-500 rounded-lg p-3 focus:outline-none focus:border-red-500 mb-4"
                  />
                  <Button
                    onClick={handleConfirm}
                    disabled={submitting}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-6"
                  >
                    {submitting ? (
                      <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Booking...</>
                    ) : (
                      <>Confirm {formatDayLabel(selectedSlot.start)} at {formatTimeLabel(selectedSlot.start)} CT</>
                    )}
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}