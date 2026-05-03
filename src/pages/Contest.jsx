import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import SEO from '@/components/SEO';
import SchemaMarkup from '@/components/SchemaMarkup';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  ArrowRight,
  CheckCircle2,
  Gift,
  Lightbulb,
  Radio,
  Trophy,
  Sparkles,
  Youtube,
  Loader2,
  Rocket,
  Send,
} from 'lucide-react';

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

const STEPS = [
  {
    icon: Lightbulb,
    title: 'Share your idea',
    text: 'Tell me what you want built and who it helps.',
  },
  {
    icon: Radio,
    title: 'Watch it live',
    text: 'Selected ideas will be built during live YouTube sessions.',
  },
  {
    icon: Gift,
    title: 'Get the finished app',
    text: 'The winning submitter receives the completed app for free.',
  },
];

const HIGHLIGHTS = [
  ['One winner weekly', 'A new app idea is selected each week from submitted entries.'],
  ['Built live', 'The build process becomes educational YouTube content for the community.'],
  ['You keep the app', 'If your idea wins, the completed app is handed over to you.'],
];

const REQUIRED_FIELDS = ['full_name', 'email', 'app_idea', 'youtube_permission'];

const fieldInputCls =
  'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 dark:bg-[#0d1117] dark:border-gray-700 dark:text-white dark:placeholder:text-gray-500 focus:border-red-500/60 focus-visible:ring-red-500/20';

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

    // Notify Will via email (non-blocking — don't fail submission if email fails)
    const escapeHtml = (str) =>
      String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    const row = (label, value) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #1f2937;color:#9ca3af;font-size:12px;text-transform:uppercase;letter-spacing:1px;width:180px;vertical-align:top;">${label}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #1f2937;color:#ffffff;font-size:14px;line-height:1.55;white-space:pre-wrap;">${escapeHtml(value) || '<span style="color:#6b7280;">—</span>'}</td>
      </tr>`;

    const body = `
      <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#0a0e17;padding:32px 16px;">
        <div style="max-width:640px;margin:0 auto;background:#111827;border:1px solid #1f2937;border-radius:12px;overflow:hidden;">
          <div style="background:linear-gradient(90deg,#dc2626,#f97316);height:4px;"></div>
          <div style="padding:28px 28px 8px;">
            <h1 style="color:#ffffff;font-size:22px;margin:0 0 6px;">New Contest Submission</h1>
            <p style="color:#9ca3af;font-size:14px;margin:0;">Free App Build Contest — kodebase.us/contest</p>
          </div>
          <table style="width:100%;border-collapse:collapse;margin-top:12px;">
            ${row('Name', form.full_name)}
            ${row('Email', form.email)}
            ${row('App Name', form.app_name)}
            ${row('What it should do', form.app_idea)}
            ${row('Problem it solves', form.problem)}
            ${row('Target users', form.target_users)}
            ${row('Why pick this', form.why_pick)}
            ${row('YouTube permission', form.youtube_permission ? 'Yes' : 'No')}
          </table>
          <div style="padding:18px 28px;background:#0d1117;border-top:1px solid #1f2937;">
            <p style="color:#6b7280;font-size:12px;margin:0;">Sent automatically from the Contest page.</p>
          </div>
        </div>
      </div>
    `;

    base44.functions.invoke('sendEmail', {
      to: 'iamwillkode@gmail.com',
      subject: `New Contest Submission — ${form.app_name || form.full_name || 'Untitled idea'}`,
      body,
      from_name: 'KodeBase Contest',
    }).catch(() => { /* non-blocking */ });

    // Subscribe submitter to the newsletter (non-blocking)
    base44.functions.invoke('subscribeToNewsletter', {
      email: form.email,
      first_name: (form.full_name || '').split(' ')[0] || '',
      source: 'contest',
      tags: ['contest'],
    }).catch(() => { /* non-blocking */ });

    setForm(initialForm);
    setSubmitted(true);
    setIsSubmitting(false);
  };

  const completion = useMemo(() => {
    const filled = REQUIRED_FIELDS.reduce((count, field) => {
      const value = form[field];
      if (typeof value === 'boolean') return count + (value ? 1 : 0);
      return count + (value && value.trim().length > 0 ? 1 : 0);
    }, 0);
    return Math.round((filled / REQUIRED_FIELDS.length) * 100);
  }, [form]);

  return (
    <div className="bg-white text-slate-900 dark:bg-[#0a0e17] dark:text-white min-h-screen">
      <SEO
        title="Free App Build Contest — KodeBase"
        description="Submit your app idea for a chance to have Will Kode build it for free live on YouTube. One winning app idea is selected each week."
        url="https://kodebase.us/contest"
      />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "Event",
        "name": "KodeBase Free App Build Contest",
        "description": "Weekly contest where Will Kode picks one community-submitted app idea and builds it live on YouTube — winner keeps the finished app.",
        "eventStatus": "https://schema.org/EventScheduled",
        "eventAttendanceMode": "https://schema.org/OnlineEventAttendanceMode",
        "startDate": "2026-05-02",
        "location": {
          "@type": "VirtualLocation",
          "url": "https://www.youtube.com/@kodebaseofficial"
        },
        "organizer": { "@id": "https://kodebase.us/#organization" },
        "performer": { "@id": "https://kodebase.us/#person" },
        "url": "https://kodebase.us/contest",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "url": "https://kodebase.us/contest"
        }
      }} />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Contest", "item": "https://kodebase.us/contest" }
        ]
      }} />

      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* ambient glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[520px] bg-red-600/20 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-40 right-0 w-[420px] h-[420px] bg-orange-500/10 rounded-full blur-[150px] pointer-events-none" />
        {/* faint grid */}
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse at top, black 35%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at top, black 35%, transparent 75%)',
          }}
        />

        <div className="container mx-auto px-6 relative z-10 pt-14 pb-16 sm:pt-20 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center"
          >
            {/* Left: copy */}
            <div>
              <div className="inline-flex items-center gap-2 bg-red-600/15 border border-red-500/30 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
                <Trophy className="w-4 h-4 text-red-300" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-red-200">
                  Weekly Free App Build Contest
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-bold text-slate-900 dark:text-white mb-6 leading-[1.02] tracking-tight">
                Submit your app idea.{' '}
                <span className="bg-gradient-to-r from-red-400 via-rose-400 to-orange-400 bg-clip-text text-transparent">
                  I might build it for free.
                </span>
              </h1>

              <p className="text-slate-700 dark:text-gray-300 text-lg leading-relaxed max-w-2xl mb-8">
                Every week, Will Kode will pick one app idea from the community, build it live on
                YouTube, and give the finished app to the person who submitted it.
              </p>

              <div className="flex flex-wrap gap-3">
                <a href="#submit-idea">
                  <Button className="group bg-[#01091d] hover:bg-[#0a1a3a] dark:bg-red-600 dark:hover:bg-red-700 text-white px-7 py-6 font-bold rounded-xl shadow-lg shadow-red-900/30">
                    Submit My Idea{' '}
                    <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </a>
                <a
                  href="https://www.youtube.com/@kodebaseofficial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 dark:border-gray-700 dark:bg-[#161b22] dark:hover:bg-[#1a2332] dark:text-white px-7 py-6 font-semibold rounded-xl">
                    <Youtube className="w-4 h-4 mr-1 text-red-400" /> Watch on YouTube
                  </Button>
                </a>
              </div>

              {/* trust strip */}
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-600 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
                  <span>Submissions open now</span>
                </div>
                <span className="hidden sm:block w-px h-4 bg-slate-300 dark:bg-gray-800" />
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-red-700 dark:text-red-300" />
                  <span>1 winning idea selected each week</span>
                </div>
                <span className="hidden sm:block w-px h-4 bg-slate-300 dark:bg-gray-800" />
                <div className="flex items-center gap-2">
                  <Gift className="w-4 h-4 text-red-300" />
                  <span>Winner keeps the finished app</span>
                </div>
              </div>
            </div>

            {/* Right: how it works card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              <div className="absolute -inset-px bg-gradient-to-br from-red-500/30 via-orange-500/10 to-transparent rounded-3xl blur-sm pointer-events-none" />
              <div className="relative bg-white dark:bg-[#111827]/90 backdrop-blur-md border border-slate-200 dark:border-gray-800 rounded-3xl p-6 sm:p-7 shadow-sm dark:shadow-none">
                <div className="flex items-center gap-2 mb-5">
                  <div className="h-1.5 w-1.5 rounded-full bg-red-500" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-600 dark:text-gray-400">
                    How it works
                  </span>
                </div>

                <ol className="relative space-y-3">
                  {STEPS.map((item, i) => (
                    <li key={item.title} className="relative">
                      <div className="flex gap-4 rounded-2xl border border-slate-200 dark:border-gray-800 bg-slate-50 dark:bg-[#0d1117]/80 p-4 transition-colors hover:border-red-500/30">
                        <div className="relative">
                          <div className="w-11 h-11 rounded-xl bg-red-600/15 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                            <item.icon className="w-5 h-5 text-red-300" />
                          </div>
                          <span className="absolute -top-1.5 -right-1.5 text-[10px] font-bold bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center shadow">
                            {i + 1}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-slate-900 dark:text-white font-semibold mb-1">{item.title}</h3>
                          <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed">{item.text}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-14 bg-slate-50 dark:bg-[#0d1117] border-y border-slate-200 dark:border-gray-800/70">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-5">
            {HIGHLIGHTS.map(([title, text], i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative bg-white dark:bg-[#161b22] border border-slate-200 dark:border-gray-800 rounded-2xl p-6 hover:border-red-500/30 transition-colors shadow-sm dark:shadow-none"
              >
                <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/25 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                </div>
                <h2 className="text-slate-900 dark:text-white text-lg font-bold mb-2">{title}</h2>
                <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed">{text}</p>
                <div className="absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section id="submit-idea" className="py-20 relative">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent" />
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-gray-800 rounded-full px-3.5 py-1 mb-5">
              <Rocket className="w-3.5 h-3.5 text-red-300" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-300">
                Entry Form
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight">
              Submit your app idea
            </h2>
            <p className="text-slate-600 dark:text-gray-400 max-w-xl mx-auto">
              Give me enough detail to understand the app, the audience, and why it should be
              built.
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="relative bg-white dark:bg-[#111827] border border-green-500/40 dark:border-green-500/30 rounded-3xl p-10 text-center overflow-hidden shadow-sm dark:shadow-none"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-transparent pointer-events-none" />
              <div className="relative">
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-green-500/15 border border-green-500/30 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  Your idea was submitted.
                </h3>
                <p className="text-slate-600 dark:text-gray-300 mb-7 max-w-md mx-auto">
                  If your idea is selected, I’ll reach out using the email you provided.
                </p>
                <Button
                  onClick={() => setSubmitted(false)}
                  className="bg-[#01091d] hover:bg-[#0a1a3a] dark:bg-red-600 dark:hover:bg-red-700 text-white px-6 py-5 font-semibold rounded-xl"
                >
                  Submit Another Idea
                </Button>
              </div>
            </motion.div>
          ) : (
            <div className="relative max-w-[750px] mx-auto">
              <div className="absolute -inset-px bg-gradient-to-br from-red-500/20 via-transparent to-orange-500/10 rounded-3xl blur-sm pointer-events-none" />
              <form
                onSubmit={handleSubmit}
                className="relative bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm dark:shadow-none"
              >
                {/* Progress */}
                <div className="mb-7">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold uppercase tracking-[0.16em] text-slate-600 dark:text-gray-400">
                      Required fields
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white tabular-nums">{completion}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 border border-slate-200 dark:bg-[#0d1117] dark:border-gray-800 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-red-500 to-orange-400"
                      animate={{ width: `${completion}%` }}
                      transition={{ duration: 0.4, ease: 'easeOut' }}
                    />
                  </div>
                </div>

                {/* Section 1 — About you */}
                <FieldGroup
                  step="01"
                  title="About you"
                  description="So I know who to contact if your idea wins."
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="full_name" className="text-slate-700 dark:text-gray-200">
                        Your Name
                        <RequiredDot />
                      </Label>
                      <Input
                        id="full_name"
                        value={form.full_name}
                        onChange={(e) => updateField('full_name', e.target.value)}
                        required
                        className={fieldInputCls}
                        placeholder="Jane Builder"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-slate-700 dark:text-gray-200">
                        Email
                        <RequiredDot />
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        required
                        className={fieldInputCls}
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>
                </FieldGroup>

                <Divider />

                {/* Section 2 — The idea */}
                <FieldGroup
                  step="02"
                  title="The idea"
                  description="The core of your submission."
                >
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="app_name" className="text-slate-700 dark:text-gray-200">
                        App Name
                      </Label>
                      <Input
                        id="app_name"
                        value={form.app_name}
                        onChange={(e) => updateField('app_name', e.target.value)}
                        className={fieldInputCls}
                        placeholder="Optional, but helpful"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="app_idea" className="text-slate-700 dark:text-gray-200">
                        What should the app do?
                        <RequiredDot />
                      </Label>
                      <Textarea
                        id="app_idea"
                        value={form.app_idea}
                        onChange={(e) => updateField('app_idea', e.target.value)}
                        required
                        className={`min-h-28 ${fieldInputCls}`}
                        placeholder="Describe the app idea in a few sentences."
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="problem" className="text-slate-700 dark:text-gray-200">
                        What problem does it solve?
                      </Label>
                      <Textarea
                        id="problem"
                        value={form.problem}
                        onChange={(e) => updateField('problem', e.target.value)}
                        className={`min-h-24 ${fieldInputCls}`}
                        placeholder="Tell me the pain point or need behind the idea."
                      />
                    </div>
                  </div>
                </FieldGroup>

                <Divider />

                {/* Section 3 — Audience & pitch */}
                <FieldGroup
                  step="03"
                  title="Audience & pitch"
                  description="Help me understand the why."
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="target_users" className="text-slate-700 dark:text-gray-200">
                        Who is it for?
                      </Label>
                      <Textarea
                        id="target_users"
                        value={form.target_users}
                        onChange={(e) => updateField('target_users', e.target.value)}
                        className={`min-h-24 ${fieldInputCls}`}
                        placeholder="Creators, small businesses, parents, coaches..."
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="why_pick" className="text-slate-700 dark:text-gray-200">
                        Why should this idea be picked?
                      </Label>
                      <Textarea
                        id="why_pick"
                        value={form.why_pick}
                        onChange={(e) => updateField('why_pick', e.target.value)}
                        className={`min-h-24 ${fieldInputCls}`}
                        placeholder="What makes this useful, fun, or worth building live?"
                      />
                    </div>
                  </div>
                </FieldGroup>

                {/* Permission */}
                <label
                  className={`mt-7 flex items-start gap-3 rounded-2xl border p-4 text-sm cursor-pointer transition-colors ${
                    form.youtube_permission
                      ? 'border-red-500/40 bg-red-50 text-slate-700 dark:bg-red-500/5 dark:text-gray-200'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-gray-800 dark:bg-[#0d1117] dark:text-gray-300 dark:hover:border-gray-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={form.youtube_permission}
                    onChange={(e) => updateField('youtube_permission', e.target.checked)}
                    required
                    className="mt-1 h-4 w-4 accent-red-600"
                  />
                  <span>
                    I understand that if my idea is selected, the app may be built live on YouTube
                    and discussed publicly as part of the stream.
                  </span>
                </label>

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-7 w-full bg-[#01091d] hover:bg-[#0a1a3a] dark:bg-red-600 dark:hover:bg-red-700 disabled:opacity-80 text-white py-6 font-bold rounded-xl shadow-lg shadow-red-900/30 text-base"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" /> Submit My App Idea
                    </>
                  )}
                </Button>

                <p className="text-center text-xs text-gray-500 mt-4">
                  Required fields are marked with <span className="text-red-400">•</span>
                </p>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

/* ----------------- Local UI helpers (kept in-file to honor minimal-files rule) ----------------- */

function FieldGroup({ step, title, description, children }) {
  return (
    <div>
      <div className="flex items-baseline gap-3 mb-5">
        <span className="text-[11px] font-bold tabular-nums tracking-[0.2em] text-red-400">
          {step}
        </span>
        <div>
          <h3 className="text-slate-900 dark:text-white font-semibold text-base sm:text-lg leading-tight">{title}</h3>
          {description && (
            <p className="text-slate-500 dark:text-gray-500 text-sm mt-0.5">{description}</p>
          )}
        </div>
      </div>
      {children}
    </div>
  );
}

function Divider() {
  return <div className="my-8 h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-gray-800 to-transparent" />;
}

function RequiredDot() {
  return <span className="ml-1 text-red-400" aria-hidden="true">•</span>;
}