import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Briefcase, Headphones, Share2 } from "lucide-react";
import { Link } from "react-router-dom";
import { trackEvent } from "@/components/GoogleAnalytics";

const trackCta = (params) => {
  try {
    trackEvent("cta_click", params);
  } catch (_e) { /* non-blocking */ }
};

const SOCIALS = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/@kodebaseofficial",
    svg: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
    ),
  },
  {
    name: "X / Twitter",
    href: "https://x.com/iamwillkode",
    svg: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@kodebase",
    svg: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/williamburgess86/",
    svg: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.852 3.37-1.852 3.601 0 4.267 2.37 4.267 5.455v6.288zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
    ),
  },
];

const METHODS = [
  {
    type: "social",
    icon: Share2,
    title: "Social",
    desc: "Follow along and DM me on your favorite platform.",
  },
  {
    icon: MessageSquare,
    title: "Discord",
    desc: "Join the KodeBase community to chat with builders.",
    label: "Join the server",
    href: "https://discord.com/invite/cwEv93EwBA",
    external: true,
  },
  {
    icon: Briefcase,
    title: "Hire Me",
    desc: "For custom projects, MVPs, or full builds.",
    label: "View services",
    href: "/services/hire-me",
    external: false,
  },
  {
    icon: Headphones,
    title: "Kode Sessions",
    desc: "Book a 1-on-1 expert session to unblock fast.",
    label: "Book a session",
    href: "/services/kode-sessions",
    external: false,
  },
];

export default function CTContactMethods() {
  return (
    <div className="space-y-3">
      <div className="mb-2">
        <h2 className="text-xl font-bold text-white mb-1">Other ways to reach me</h2>
        <p className="text-sm text-gray-400">
          Pick the channel that fits your need.
        </p>
      </div>

      {METHODS.map((m, i) => {
        const Icon = m.icon;

        // Special render for the Social card — list profiles inside the card
        if (m.type === "social") {
          return (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.05, 0.2), ease: "easeOut" }}
              className="bg-[#161b22] border border-gray-800 rounded-xl p-4"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-red-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-white font-bold text-sm mb-0.5">{m.title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed mb-3">
                    {m.desc}
                  </p>
                  <ul className="space-y-1.5">
                    {SOCIALS.map((s) => (
                      <li key={s.name}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackCta({ cta_label: s.name, cta_location: 'contact_page_social', destination: s.href })}
                          className="group flex items-center gap-2.5 text-xs text-gray-300 hover:text-white transition-colors"
                        >
                          <span className="w-7 h-7 rounded-md bg-white/5 border border-gray-700/60 flex items-center justify-center text-gray-400 group-hover:text-red-400 group-hover:border-red-500/40 transition-colors">
                            {s.svg}
                          </span>
                          <span className="font-medium">{s.name}</span>
                          <span className="ml-auto text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          );
        }

        const content = (
          <div className="group bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-xl p-4 transition-all hover:-translate-y-0.5 cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-red-400" />
              </div>
              <div className="min-w-0">
                <h3 className="text-white font-bold text-sm mb-0.5">{m.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed mb-1.5">
                  {m.desc}
                </p>
                <span className="text-xs font-medium text-red-400 group-hover:text-red-300 transition-colors break-all">
                  {m.label} →
                </span>
              </div>
            </div>
          </div>
        );

        return (
          <motion.div
            key={m.title}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3, delay: Math.min(i * 0.05, 0.2), ease: "easeOut" }}
          >
            {m.external ? (
              <a
                href={m.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCta({ cta_label: m.title, cta_location: 'contact_page_methods', destination: m.href })}
              >
                {content}
              </a>
            ) : (
              <Link
                to={m.href}
                onClick={() => trackCta({ cta_label: m.title, cta_location: 'contact_page_methods', destination: m.href })}
              >
                {content}
              </Link>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}