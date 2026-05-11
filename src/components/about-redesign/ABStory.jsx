import React from "react";
import { motion } from "framer-motion";

const CHAPTERS = [
  {
    period: "1997 – 2014",
    title: "The Foundation",
    body: [
      "I started in the trenches — running servers, networks, and security for businesses that couldn't afford downtime. Linux, Windows, DNS, firewalls, IAM, monitoring. The unglamorous stuff that keeps companies alive.",
      "Those years taught me how real systems break, and how to build them so they don't.",
    ],
  },
  {
    period: "2015 – 2022",
    title: "The Scale-Up",
    body: [
      "I led marketing and analytics at Velocity Restorations and helped scale revenue from $8M to $60M+. Then I jumped into enterprise SEO at Charles River Interactive — IDG, PCWorld, Macworld — owning technical audits and Core Web Vitals.",
      "I learned how to turn engineering work into measurable business outcomes.",
    ],
  },
  {
    period: "2022 – Now",
    title: "The Build",
    body: [
      "I went all-in on Base44 the moment I saw it — literally one of the first 3 people to sign up as an OG Partner. Today I'm a certified Base44 Expert, Founding Ambassador, and trusted Moderator on both the Base44 Discord and Reddit communities.",
      "I've been featured multiple times by Base44 across their social media and newsletter, and I have direct access to the Base44 development team — meeting with them regularly to provide product feedback that shapes the platform.",
      "I spend 10–12 hours a day inside the Base44 communities answering questions and giving free expert advice. KodeBase is where I publish everything I learn: free tools, prompt libraries, tutorials, and services for the people building next.",
    ],
  },
];

export default function ABStory() {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[820px] mx-auto px-6 py-16 md:py-24">
        <div className="mb-10">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            My Path
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            Three decades. One throughline:{" "}
            <span className="text-gray-400">ship things that work.</span>
          </h2>
        </div>

        <div className="space-y-10">
          {CHAPTERS.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: Math.min(i * 0.05, 0.15), ease: "easeOut" }}
              className="relative pl-6 border-l border-gray-800"
            >
              <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full bg-red-500 ring-4 ring-[#0a0e17]" />
              <div className="text-xs font-mono text-red-400 mb-2 uppercase tracking-wider">
                {c.period}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{c.title}</h3>
              <div className="space-y-3">
                {c.body.map((p, j) => (
                  <p key={j} className="text-gray-300 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}