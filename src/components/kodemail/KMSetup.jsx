import React from "react";
import { Wand2, ShieldCheck, Building2 } from "lucide-react";

const BLOCKS = [
  {
    icon: Wand2,
    title: "Setup Without the Technical Headache",
    body:
      "There are no DNS records to copy and no confusing mail-server settings to figure out. Connect Cloudflare, choose your email address, and let the platform handle the technical configuration. The built-in AI setup assistant can create new addresses, check your configuration, diagnose delivery problems, and safely repair supported settings with your approval.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by Design",
    body:
      "Your Cloudflare password is never shared with the platform. Access is granted securely through Cloudflare with limited permissions, and sensitive credentials remain protected on the server. Important DNS changes require your confirmation, and you'll be warned before replacing an existing email provider.",
  },
  {
    icon: Building2,
    title: "Built for Modern Businesses",
    body:
      "Perfect for entrepreneurs, agencies, freelancers, startups, creators, and small businesses that want professional email without a complicated setup process.",
  },
];

export default function KMSetup() {
  return (
    <section className="py-16 border-b border-gray-800/50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-6">
          {BLOCKS.map(({ icon: Icon, title, body }) => (
            <div key={title} className="bg-[#111827] border border-gray-800 rounded-xl p-6">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}