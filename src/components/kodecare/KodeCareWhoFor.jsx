import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, Rocket, Users, Building2 } from "lucide-react";

const cards = [
  {
    icon: TrendingUp,
    title: "Growing Businesses",
    desc: "You need regular updates, improvements, and support, but you are not ready to hire a full internal team.",
  },
  {
    icon: Rocket,
    title: "Founders",
    desc: "You need help shipping updates, fixing issues, and improving your business without managing multiple freelancers.",
  },
  {
    icon: Users,
    title: "Agencies",
    desc: "You need a reliable partner for overflow work, client support, technical fixes, or ongoing execution.",
  },
  {
    icon: Building2,
    title: "Established Brands",
    desc: "You need consistent help with optimization, development, troubleshooting, and growth-focused updates.",
  },
];

export default function KodeCareWhoFor() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Who KodeCare is For</h2>
        <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-[#161b22] border border-gray-800 rounded-xl p-6"
            >
              <card.icon className="w-7 h-7 text-red-400 mb-3" />
              <h3 className="text-white font-semibold mb-2">{card.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}