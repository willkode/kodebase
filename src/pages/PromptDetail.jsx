import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Sparkles, Star, Check, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import SchemaMarkup from '@/components/SchemaMarkup';
import { PROMPTS } from '@/lib/promptData';
import PromptDetailSidebar from '@/components/prompt/PromptDetailSidebar';
import PromptEmailGateModal from '@/components/prompt/PromptEmailGateModal';
import conversionTracker from '@/lib/conversionTracker';

import PDHero from '@/components/prompt-detail-redesign/PDHero';
import PDInstructions from '@/components/prompt-detail-redesign/PDInstructions';
import PDPromptBlock from '@/components/prompt-detail-redesign/PDPromptBlock';
import PDServicesCTA from '@/components/prompt-detail-redesign/PDServicesCTA';
import PDTags from '@/components/prompt-detail-redesign/PDTags';

export default function PromptDetail() {
  const { slug } = useParams();
  const prompt = PROMPTS.find(p => p.slug === slug);
  const [copied, setCopied] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);

  const performCopy = () => {
    if (!prompt) return;
    navigator.clipboard.writeText(prompt.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    // Track prompt copy for analytics (non-blocking, never breaks UX).
    try {
      conversionTracker.track('prompt_copy', prompt.title, {
        slug: prompt.slug,
        category: prompt.category || '',
      });
    } catch (_e) { /* analytics never breaks the app */ }
  };

  const handleCopy = () => {
    let alreadySubscribed = false;
    try {
      alreadySubscribed = localStorage.getItem('kb_prompt_gate_subscribed') === '1';
    } catch (_e) { /* non-blocking */ }
    if (alreadySubscribed) {
      performCopy();
      return;
    }
    setGateOpen(true);
  };

  const handleSubscribed = () => {
    setGateOpen(false);
    performCopy();
  };

  if (!prompt) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Prompt not found</h1>
          <Link to="/PromptLibrary">
            <Button className="bg-red-600 hover:bg-red-700 text-white">Back to Library</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e17]">
      <SEO
        title={`${prompt.title} — Prompt Library`}
        description={prompt.description}
        url={`https://kodebase.us/prompts/${prompt.slug}`}
        type="article"
      />
      <BreadcrumbSchema
        items={[
          { name: "Prompt Library", url: "/PromptLibrary" },
          { name: prompt.title, url: `/prompts/${prompt.slug}` },
        ]}
      />
      <SchemaMarkup
        schema={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: prompt.title,
          description: prompt.description,
          author: { "@type": "Person", name: "Will Kode" },
          publisher: { "@id": "https://kodebase.us/#organization" },
          url: `https://kodebase.us/prompts/${prompt.slug}`,
          keywords: (prompt.tags || []).join(", "),
        }}
      />

      <PDHero prompt={prompt} />

      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Live Series Video — shown on complete-support-ticket-system */}
            {prompt.slug === 'complete-support-ticket-system' && (
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-red-600 text-white px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> Live Series — Session 3
                  </span>
                  <span className="text-xs text-gray-400">Watch the full build walkthrough</span>
                </div>
                <a
                  href="https://www.youtube.com/live/OTgoAz5-3YY"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Watch Support Ticket System — Session 3 on YouTube"
                  className="group relative block w-full overflow-hidden rounded-xl border border-gray-800 bg-black"
                  style={{ aspectRatio: '16 / 9' }}
                >
                  <img
                    src="https://media.base44.com/images/public/6929fb00a7a87c74088419c3/f1224981b_image.png"
                    alt="Support Ticket System — Session 3 cover"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-red-600 group-hover:bg-red-700 flex items-center justify-center shadow-2xl ring-4 ring-white/10 transition-colors">
                      <svg viewBox="0 0 24 24" fill="white" className="w-10 h-10 md:w-12 md:h-12 ml-1" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </a>
              </div>
            )}

            <PDInstructions instructions={prompt.instructions} />

            {/* SEO Audit Promo — shown on base44-seo-setup-react-helmet-async (above prompt) */}
            {prompt.slug === 'base44-seo-setup-react-helmet-async' && (
              <div className="bg-gradient-to-br from-green-600/10 to-emerald-500/10 border border-green-500/30 rounded-2xl overflow-hidden mb-8">
                <div className="grid md:grid-cols-5 gap-0">
                  <div className="md:col-span-2 relative aspect-[4/3] md:aspect-auto bg-[#0d1117] overflow-hidden">
                    <img
                      src="https://media.base44.com/images/public/6929fb00a7a87c74088419c3/f4916fe8c_generated_image.png"
                      alt="SEO Audit + Fix Service"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0d1117]/30 md:to-[#0d1117]/0" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-green-600 text-white text-[10px] font-bold uppercase tracking-wider">
                      New Service
                    </div>
                  </div>

                  <div className="md:col-span-3 p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-green-400" />
                      </div>
                      <span className="text-xs font-bold text-green-300 uppercase tracking-wider">SEO Audit + Fix</span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Want a human SEO expert to handle it?</h3>
                    <p className="text-gray-300 mb-5 leading-relaxed text-sm">
                      This prompt gets your Base44 SEO foundation in place. If you want a <strong className="text-white">full expert SEO audit</strong> of your live site — or want me to implement everything for you — grab the SEO Audit + Fix service. Backed by <strong className="text-white">10 years of SEO experience</strong>.
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <Link to="/services/seo-audit">
                        <button className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                          Get SEO Audit + Fix <ArrowRight className="w-4 h-4" />
                        </button>
                      </Link>
                      <span className="text-gray-400 text-sm">Starting at <strong className="text-white">$50</strong></span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <PDPromptBlock prompt={prompt} copied={copied} onCopy={handleCopy} />

            {/* Kode Blog Engine Pro Upgrade — shown on lightweight-ai-blog-system */}
            {prompt.slug === 'lightweight-ai-blog-system' && (
              <div className="bg-gradient-to-br from-orange-600/10 to-red-500/10 border border-orange-500/30 rounded-2xl p-8 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center shrink-0">
                    <Sparkles className="w-6 h-6 text-orange-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">Want the Pro Version? Upgrade to Kode Blog Engine</h3>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      This prompt gets you a clean, working blog. The <strong className="text-white">Kode Blog Engine</strong> takes it 10x further — 22 sequential pro prompts that build a full AI auto-blogging system into your app, optimized for SEO from day one.
                    </p>
                    <ul className="text-sm text-gray-400 space-y-1.5 mb-6">
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-orange-400" /> 20+ SEO checks with "Fix with AI" buttons</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-orange-400" /> Internal linking, content planning &amp; auto-fill calendar</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-orange-400" /> Refresh recommendations + repurposing to 10+ channels</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-orange-400" /> Approval workflow, analytics &amp; optional Search Console</li>
                    </ul>
                    <Link to="/services/prompt-packages/kode-blog-engine">
                      <button className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                        Upgrade to Kode Blog Engine <ArrowRight className="w-4 h-4" />
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Security Audit Promo — shown on base44-rls-audit-fix */}
            {prompt.slug === 'base44-rls-audit-fix' && (
              <div className="bg-gradient-to-br from-emerald-600/10 to-cyan-500/10 border border-emerald-500/30 rounded-2xl p-8 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0">
                    <Star className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">Want a Professional Security Audit?</h3>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      This prompt is a great start — but if you want a <strong className="text-white">full expert-led security audit</strong> of your entire app, Will Kode offers a comprehensive Security Audit + Fix service. Every entity, every rule, every backend function — reviewed and hardened by a 30-year developer.
                    </p>
                    <ul className="text-sm text-gray-400 space-y-1.5 mb-6">
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Full RLS, CRUD, and role-based access audit</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Backend function & integration security review</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> All issues fixed — not just reported</li>
                    </ul>
                    <Link to="/services/security-audit">
                      <button className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                        Get a Full Security Audit <ArrowRight className="w-4 h-4" />
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            )}

            <PDServicesCTA />

            <PDTags tags={prompt.tags} />
          </div>

          {/* Right Sidebar */}
          <aside className="w-full lg:w-72 xl:w-80 shrink-0">
            <div className="lg:sticky lg:top-24">
              <PromptDetailSidebar />
            </div>
          </aside>
        </div>
      </div>

      <PromptEmailGateModal
        open={gateOpen}
        onClose={() => setGateOpen(false)}
        onSubscribed={handleSubscribed}
        promptSlug={prompt.slug}
        promptTitle={prompt.title}
      />
    </div>
  );
}