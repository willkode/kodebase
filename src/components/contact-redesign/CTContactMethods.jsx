import React from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare, Briefcase, Headphones } from "lucide-react";
import { Link } from "react-router-dom";

const METHODS = [
  {
    icon: Mail,
    title: "Email",
    desc: "Best for general inquiries and project intros.",
    label: "Willhb86@gmail.com",
    href: "mailto:Willhb86@gmail.com",
    external: true,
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
              <a href={m.href} target="_blank" rel="noopener noreferrer">
                {content}
              </a>
            ) : (
              <Link to={m.href}>{content}</Link>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}