import React from "react";
import { Clock } from "lucide-react";

export default function KodeCareAvailability({ availableHours, loading }) {
  if (loading) return null;

  const urgency = availableHours <= 20 ? "text-red-400" : availableHours <= 60 ? "text-yellow-400" : "text-green-400";
  const label = availableHours <= 0
    ? "Fully Booked — Join Waitlist"
    : availableHours <= 20
    ? "Almost Full — Limited Hours Left"
    : `${availableHours} Hours Available`;

  return (
    <div className="bg-[#111827] border border-white/10 rounded-xl p-4 flex items-center justify-center gap-3">
      <Clock className={`w-5 h-5 ${urgency}`} />
      <span className={`text-sm font-semibold ${urgency}`}>{label}</span>
      {availableHours > 0 && (
        <span className="text-gray-500 text-xs">this month</span>
      )}
    </div>
  );
}