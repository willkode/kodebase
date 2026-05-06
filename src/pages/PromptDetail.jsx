import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Copy, Check, Sparkles, Star, Wrench, ArrowRight, Headphones, Heart, TrendingUp } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';
import { PROMPTS } from '@/lib/promptData';
import PromptDetailSidebar from '@/components/prompt/PromptDetailSidebar';
import PromptEmailGateModal from '@/components/prompt/PromptEmailGateModal';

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
      <SEO title={`${prompt.title} — Prompt Library`} description={prompt.description} />

      {/* Hero Section with Background Image */}
      {prompt.featured_image ? (
        <div
          className="relative w-full overflow-hidden"
          style={{ maxHeight: '500px', minHeight: '300px', height: '50vw' }}
        >
          <img
            src={prompt.featured_image}
            alt={prompt.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-[#0a0e17]/70 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end">
            <div className="container mx-auto px-6 max-w-6xl pb-8">
              <Link to="/PromptLibrary" className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-6">
                <ArrowLeft className="w-4 h-4" /> Back to Prompt Library
              </Link>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-xs font-medium text-red-300 bg-red-500/20 backdrop-blur-sm px-2.5 py-1 rounded">{prompt.category}</span>
                {prompt.featured && (
                  <span className="text-xs font-bold text-yellow-300 bg-yellow-500/20 backdrop-blur-sm border border-yellow-500/30 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3" /> Featured
                  </span>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">{prompt.title}</h1>
            </div>
          </div>
        </div>
      ) : (
        <div className="container mx-auto px-6 pt-8 max-w-6xl">
          <Link to="/PromptLibrary" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Prompt Library
          </Link>
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="text-xs font-medium text-red-400 bg-red-500/10 px-2.5 py-1 rounded">{prompt.category}</span>
              {prompt.featured && (
                <span className="text-xs font-bold text-yellow-400 bg-yellow-500/10 border border-yellow-500/30 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3" /> Featured
                </span>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{prompt.title}</h1>
          </div>
        </div>
      )}

      <div className="container mx-auto px-6 pb-20 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content */}
        <div className="flex-1 min-w-0">
        {/* Description */}
        <p className="text-gray-400 text-lg leading-relaxed mt-6 mb-8">{prompt.description}</p>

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

        {/* Instructions */}
        {prompt.instructions && (
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-6 mb-8">
            <h2 className="text-sm font-bold text-blue-300 uppercase tracking-wider mb-3">Instructions</h2>
            <ReactMarkdown
              className="text-blue-200 text-sm leading-relaxed prose prose-sm prose-invert max-w-none
                [&_strong]:text-white [&_strong]:font-semibold
                [&_ul]:list-disc [&_ul]:ml-4 [&_ul]:mt-2 [&_ul]:space-y-1
                [&_ol]:list-decimal [&_ol]:ml-4 [&_ol]:mt-2 [&_ol]:space-y-1
                [&_li]:text-blue-200
                [&_p]:mb-3 [&_p:last-child]:mb-0
                [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-blue-100 [&_h2]:mt-4 [&_h2]:mb-2
                [&_h3]:text-sm [&_h3]:font-bold [&_h3]:text-blue-100 [&_h3]:mt-3 [&_h3]:mb-1"
            >
              {prompt.instructions}
            </ReactMarkdown>
          </div>
        )}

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

        {/* Prompt Content */}
        <div className="bg-[#1a2332] border border-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="flex items-center justify-between px-5 py-3 border-b border-gray-800">
            <span className="text-xs text-gray-400 font-medium">Prompt</span>
            <Button size="sm" variant="ghost" onClick={handleCopy} className="text-gray-400 hover:text-white gap-2">
              {copied ? <><Check className="w-4 h-4 text-green-400" /> Copied!</> : <><Copy className="w-4 h-4" /> Copy Prompt</>}
            </Button>
          </div>
          <pre className="p-6 text-sm text-gray-300 whitespace-pre-wrap font-mono leading-relaxed max-h-[70vh] overflow-y-auto">
            {prompt.prompt}
          </pre>
        </div>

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


        {/* Services CTA — all prompt pages */}
        <div className="bg-gradient-to-br from-purple-600/10 to-blue-500/10 border border-purple-500/30 rounded-2xl p-8 mb-8">
          <h3 className="text-xl font-bold text-white mb-2">Need Hands-On Expert Help?</h3>
          <p className="text-gray-300 mb-8 leading-relaxed">
            Want a pro developer to help you build, fix, or maintain your app? Will Kode has you covered.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-[#0d1117] border border-gray-800 rounded-xl p-5 flex flex-col">
              <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center mb-3">
                <Wrench className="w-5 h-5 text-red-400" />
              </div>
              <h4 className="text-base font-semibold text-white mb-1.5">ER Service</h4>
              <p className="text-xs text-gray-400 mb-4 flex-1">Fast-turnaround emergency repair. We diagnose and fix critical bugs, broken logic, and security issues so your app works again.</p>
              <Link to="/services/er-service">
                <button className="w-full inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-medium text-sm px-4 py-2.5 rounded-lg transition-colors">
                  Get Emergency Fix <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
            </div>

            <div className="bg-[#0d1117] border border-gray-800 rounded-xl p-5 flex flex-col">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center mb-3">
                <Headphones className="w-5 h-5 text-blue-400" />
              </div>
              <h4 className="text-base font-semibold text-white mb-1.5">Kode Sessions</h4>
              <p className="text-xs text-gray-400 mb-4 flex-1">1-on-1 live sessions with Will Kode. Walk through your code, debug together, get architecture advice, or learn how to build smarter.</p>
              <Link to="/services/kode-sessions">
                <button className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 py-2.5 rounded-lg transition-colors">
                  Book a Session <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
            </div>

            <div className="bg-[#0d1117] border border-gray-800 rounded-xl p-5 flex flex-col">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center mb-3">
                <Heart className="w-5 h-5 text-purple-400" />
              </div>
              <h4 className="text-base font-semibold text-white mb-1.5">KodeCare</h4>
              <p className="text-xs text-gray-400 mb-4 flex-1">Ongoing monthly support retainer. Bug fixes, feature help, code reviews, and priority access — all handled by a pro developer.</p>
              <Link to="/services/kodecare">
                <button className="w-full inline-flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-medium text-sm px-4 py-2.5 rounded-lg transition-colors">
                  Learn About KodeCare <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {prompt.tags.map(tag => (
            <span key={tag} className="text-xs text-gray-500 bg-gray-800 px-3 py-1 rounded-full">#{tag}</span>
          ))}
        </div>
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