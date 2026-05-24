import React from 'react';

export default function ABBio() {
  return (
    <section className="py-20 px-6 bg-[#0a0e17]">
      <div className="container mx-auto max-w-4xl">
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white font-heading">Will Kode</h2>
          
          <p className="text-lg text-gray-300 leading-relaxed">
            Also known as <a href="https://www.linkedin.com/in/williamburgess86/" target="_blank" rel="noopener noreferrer" className="font-semibold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent hover:from-red-300 hover:to-orange-300 transition-all">William Burgess</a>, is a full-stack developer, AI builder, and marketing strategist with decades of experience turning ideas into real software products. He specializes in Base44 development, AI-powered workflows, app security, automation, SEO, and growth strategy.
          </p>

          <p className="text-lg text-gray-300 leading-relaxed">
            As the founder of <a href="https://kodeagency.us/" target="_blank" rel="noopener noreferrer" className="font-semibold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent hover:from-red-300 hover:to-orange-300 transition-all">Kode Agency</a> and creator of Kodebase, Will helps entrepreneurs, creators, and businesses build smarter applications, fix broken systems, and launch products that are secure, scalable, and built for real-world use. His work blends technical depth with marketing strategy, giving clients more than just code — he helps them build software that can actually grow into a business.
          </p>
        </div>
      </div>
    </section>
  );
}