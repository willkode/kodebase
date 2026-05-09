import React from "react";
import AgentSkillCard from "@/components/learn/AgentSkillCard";

export default function ASSkillsGrid({ skills }) {
  return (
    <section id="skills" className="border-b border-gray-800/50 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            The skill library
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
            {skills.length} expert skills, ready to copy.
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            Each skill is a focused playbook — short enough to stay sharp, deep enough to deliver real expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill) => (
            <AgentSkillCard key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}