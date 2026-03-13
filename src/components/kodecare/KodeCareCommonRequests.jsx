import React from "react";
import { CheckCircle2 } from "lucide-react";

const requests = [
  "Fix broken pages or forms",
  "Update site content or layouts",
  "Add new sections or landing pages",
  "Improve performance or usability",
  "Troubleshoot technical issues",
  "Review funnels and conversion paths",
  "Handle recurring monthly dev tasks",
  "Make ongoing UX or design improvements",
  "Plan and ship new features",
  "Clean up technical problems before they grow",
];

export default function KodeCareCommonRequests() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl font-bold text-white text-center mb-10">Common Ways Clients Use KodeCare</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {requests.map((item, i) => (
            <div key={i} className="flex items-start gap-3 bg-[#161b22] border border-gray-800 rounded-lg px-5 py-4">
              <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
              <span className="text-gray-300 text-sm">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}