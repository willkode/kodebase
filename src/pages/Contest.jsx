import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, CheckCircle2, Gift, Lightbulb, Radio, Trophy } from 'lucide-react';

const initialForm = {
  full_name: '',
  email: '',
  app_name: '',
  app_idea: '',
  problem: '',
  target_users: '',
  why_pick: '',
  youtube_permission: false,
};

export default function Contest() {
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    await base44.entities.AppIdeaContestSubmission.create({
      ...form,
      status: 'submitted',
    });

    setForm(initialForm);
    setSubmitted(true);
    setIsSubmitting(false);
  };

  return (
    <div className="bg-[#0a0e17] min-h-screen text-white">
      <SEO
        title="Free App Build Contest — KodeBase"
        description="Submit your app idea for a chance to have Will Kode build it for free live on YouTube. One winning app idea is selected each week."
        url="https://kodebase.us/contest"
      />

      <section className="relative pt-16 pb-14 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-red-600/15 border border-red-500/30 rounded-full px-4 py-1.5 mb-6">
                <Trophy className="w-4 h-4 text-red-300" />
                <span className="text-xs font-semibold uppercase tracking-wider text-red-200">Weekly Free App Build Contest</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-5 leading-[1.05] tracking-tight">
                Submit your app idea. I might build it for free.
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mb-8">
                Every week, Will Kode will pick one app idea from the community, build it live on YouTube, and give the finished app to the person who submitted it.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#submit-idea">
                  <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-5 font-bold">
                    Submit My Idea <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
                <a href="https://www.youtube.com/@kodebaseofficial" target="_blank" rel="noopener noreferrer">
                  <Button className="border border-gray-700 bg-[#161b22] text-white hover:bg-[#1a2332] px-6 py-5 font-semibold">
                    Watch on YouTube
                  </Button>
                </a>
              </div>
            </div>

            <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6 sm:p-8">
              <div className="grid gap-4">
                {[
                  { icon: Lightbulb, title: 'Share your idea', text: 'Tell me what you want built and who it helps.' },
                  { icon: Radio, title: 'Watch it live', text: 'Selected ideas will be built during live YouTube sessions.' },
                  { icon: Gift, title: 'Get the finished app', text: 'The winning submitter receives the completed app for free.' },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 rounded-2xl border border-gray-800 bg-[#0d1117] p-4">
                    <div className="w-10 h-10 rounded-xl bg-red-600/15 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-red-300" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#0d1117] border-y border-gray-800/70">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-5">
            {[
              ['One winner weekly', 'A new app idea is selected each week from submitted entries.'],
              ['Built live', 'The build process becomes educational YouTube content for the community.'],
              ['You keep the app', 'If your idea wins, the completed app is handed over to you.'],
            ].map(([title, text]) => (
              <div key={title} className="bg-[#161b22] border border-gray-800 rounded-2xl p-5">
                <CheckCircle2 className="w-5 h-5 text-green-400 mb-3" />
                <h2 className="text-white font-bold mb-2">{title}</h2>
                <p className="text-gray-400 text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="submit-idea" className="py-16">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Submit your app idea</h2>
            <p className="text-gray-400">Give me enough detail to understand the app, the audience, and why it should be built.</p>
          </div>

          {submitted ? (
            <div className="bg-[#111827] border border-green-500/30 rounded-2xl p-8 text-center">
              <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Your idea was submitted.</h3>
              <p className="text-gray-300 mb-6">If your idea is selected, I’ll reach out using the email you provided.</p>
              <Button onClick={() => setSubmitted(false)} className="bg-red-600 hover:bg-red-700 text-white">
                Submit Another Idea
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-[#111827] border border-gray-800 rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="full_name" className="text-gray-200">Your Name</Label>
                  <Input id="full_name" value={form.full_name} onChange={(e) => updateField('full_name', e.target.value)} required className="bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500" placeholder="Jane Builder" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-200">Email</Label>
                  <Input id="email" type="email" value={form.email} onChange={(e) => updateField('email', e.target.value)} required className="bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500" placeholder="you@example.com" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="app_name" className="text-gray-200">App Name</Label>
                <Input id="app_name" value={form.app_name} onChange={(e) => updateField('app_name', e.target.value)} className="bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500" placeholder="Optional, but helpful" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="app_idea" className="text-gray-200">What should the app do?</Label>
                <Textarea id="app_idea" value={form.app_idea} onChange={(e) => updateField('app_idea', e.target.value)} required className="min-h-28 bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500" placeholder="Describe the app idea in a few sentences." />
              </div>

              <div className="space-y-2">
                <Label htmlFor="problem" className="text-gray-200">What problem does it solve?</Label>
                <Textarea id="problem" value={form.problem} onChange={(e) => updateField('problem', e.target.value)} className="min-h-24 bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500" placeholder="Tell me the pain point or need behind the idea." />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="target_users" className="text-gray-200">Who is it for?</Label>
                  <Textarea id="target_users" value={form.target_users} onChange={(e) => updateField('target_users', e.target.value)} className="min-h-24 bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500" placeholder="Creators, small businesses, parents, coaches..." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="why_pick" className="text-gray-200">Why should this idea be picked?</Label>
                  <Textarea id="why_pick" value={form.why_pick} onChange={(e) => updateField('why_pick', e.target.value)} className="min-h-24 bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500" placeholder="What makes this useful, fun, or worth building live?" />
                </div>
              </div>

              <label className="flex items-start gap-3 rounded-xl border border-gray-800 bg-[#0d1117] p-4 text-sm text-gray-300">
                <input
                  type="checkbox"
                  checked={form.youtube_permission}
                  onChange={(e) => updateField('youtube_permission', e.target.checked)}
                  required
                  className="mt-1 h-4 w-4 accent-red-600"
                />
                <span>I understand that if my idea is selected, the app may be built live on YouTube and discussed publicly as part of the stream.</span>
              </label>

              <Button type="submit" disabled={isSubmitting} className="w-full bg-red-600 hover:bg-red-700 text-white py-5 font-bold">
                {isSubmitting ? 'Submitting...' : 'Submit My App Idea'}
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}