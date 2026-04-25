import React, { useState, useEffect, useRef } from 'react';
import FeedbackModal from '@/components/FeedbackModal';
import SchemaMarkup from '@/components/SchemaMarkup';
import GlitchPreloader from '@/components/GlitchPreloader';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from './utils';
import { Search, Menu, X, ChevronDown, ArrowRight, Map, SearchCode, Sparkles, Terminal, BookOpen, Shield, Video, FileText, MonitorCheck, Headphones, Wrench, ShieldCheck, Users, Briefcase, Heart, Library, Bot, Target, Play, Megaphone } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";

const navLinks = [
  { name: 'Home', href: '/' },
  { 
    name: 'Learn', 
    dropdown: [
      { name: 'Blog', page: 'Resources', icon: FileText, desc: 'Articles & tutorials' },
      { name: 'Videos', page: 'Videos', icon: Video, desc: 'Watch & learn' },
      { name: 'Past Streams', href: '/streams', icon: Play, desc: 'Live stream replays', isNew: true },
      { name: 'Guides', page: 'Resources', icon: BookOpen, desc: 'Step-by-step guides' },
      { name: 'Prompt Library', href: '/PromptLibrary', icon: Library, desc: 'Expert prompts by Will Kode', isNew: true },
      { name: 'SuperAgent', href: '/learn/superagent', icon: Bot, desc: 'Base44 AI Agent overview', isB44: true },
    ]
  },
  { 
    name: 'Tools', 
    viewAllHref: '/Tools',
    viewAllLabel: 'View All Tools',
    dropdown: [
      { name: 'MVP Mapper', page: 'MVPMapper', icon: Map, desc: 'Plan your app architecture' },
      { name: 'Code Review', page: 'CodeReview', icon: SearchCode, desc: 'AI-powered code analysis' },
      { name: 'Prompt Analyzer', page: 'PromptAnalyzer', icon: Sparkles, desc: 'Optimize your prompts' },
      { name: 'Prompt Engine', page: 'PromptEngine', icon: Terminal, desc: 'Generate & manage prompts' },
      { name: 'API Library', page: 'APILibrary', icon: BookOpen, desc: 'Ready-to-use API prompts' },
      { name: 'KodeAudit', href: '/kodeaudit', icon: Shield, desc: 'AI security & code auditor', isNew: true },
      { name: 'Sentinel', page: 'Sentinel', icon: Shield, desc: 'Security monitoring system' },
    ]
  },
  { 
    name: 'Services', 
    viewAllHref: '/services',
    viewAllLabel: 'View All Services',
    dropdown: [
      { name: 'Kode Sessions', href: '/services/kode-sessions', icon: Headphones, desc: '1-on-1 expert sessions' },
      { name: 'ER Service', href: '/services/er-service', icon: Wrench, desc: 'Emergency app repair' },
      { name: 'Security Audit + Fix', href: '/services/security-audit', icon: ShieldCheck, desc: 'Full security review' },
      { name: 'Sentinel Pro', href: '/services/sentinel-pro', icon: MonitorCheck, desc: 'Premium monitoring', isNew: true },
      { name: 'KodeCare', href: '/services/kodecare', icon: Heart, desc: 'Ongoing monthly support retainers' },
      { name: 'Hire Me', href: '/services/hire-me', icon: Briefcase, desc: 'Custom project work' },
      { name: 'Go To Market', href: '/services/go-to-market', icon: Target, desc: 'Build your audience the right way' },
      { name: 'AI Social Media Command Center', href: '/services/social-media-command-center', icon: Megaphone, desc: 'AI social media built into your Base44 app', isNew: true },
    ]
  },
  { name: 'Community', page: 'Community' },
  { name: 'About', page: 'About' },
];

export default function Layout({ children, currentPageName }) {
  const [isFirstVisit] = useState(() => {
    if (sessionStorage.getItem('kb_visited')) return false;
    sessionStorage.setItem('kb_visited', '1');
    return true;
  });
  const [showPreloader, setShowPreloader] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRef = useRef(null);
  const dropdownTimeoutRef = useRef(null);
  
  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
    retry: false
  });

  const isLoggedIn = !!user;
  
  const location = useLocation();

  useEffect(() => {
    if (location) {
      window.scrollTo(0, 0);
    }
  }, [location?.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handlePreloaderComplete = () => {
    setShowPreloader(false);
  };

  if (currentPageName === 'ComingSoon') {
    return (
      <HelmetProvider>
        <>
          {showPreloader && <GlitchPreloader onComplete={handlePreloaderComplete} quick={!isFirstVisit} />}
          {children}
        </>
      </HelmetProvider>
    );
  }

  return (
    <HelmetProvider>
    <Helmet>
      <title>KodeBase — Master the Art of Vibe Coding</title>
      <meta name="description" content="Learn to build full-stack apps with AI, master prompt engineering, and get access to pro tools, templates, and a community of builders. Hosted by Will Kode, a 30-year developer." />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="KodeBase" />
      <meta property="og:title" content="KodeBase — Master the Art of Vibe Coding" />
      <meta property="og:description" content="Learn to build full-stack apps with AI, master prompt engineering, and get access to pro tools, templates, and a community of builders. Hosted by Will Kode, a 30-year developer." />
      <meta property="og:image" content="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png" />
      <meta property="og:url" content="https://kodebase.us" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@iamwillkode" />
      <meta name="twitter:creator" content="@iamwillkode" />
      <meta name="twitter:title" content="KodeBase — Master the Art of Vibe Coding" />
      <meta name="twitter:description" content="Learn to build full-stack apps with AI, master prompt engineering, and get access to pro tools, templates, and a community of builders." />
      <meta name="twitter:image" content="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png" />
      <meta name="author" content="Will Kode" />
      <meta name="robots" content="index, follow" />
    </Helmet>
    <SchemaMarkup schema={{
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://kodebase.us/#organization",
          "name": "KodeBase",
          "url": "https://kodebase.us",
          "logo": {
            "@type": "ImageObject",
            "url": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png",
            "width": 400,
            "height": 100
          },
          "sameAs": [
            "https://www.youtube.com/@kodebaseofficial",
            "https://x.com/iamwillkode",
            "https://www.tiktok.com/@kodebase",
            "https://discord.com/invite/cwEv93EwBA"
          ]
        },
        {
          "@type": "WebSite",
          "@id": "https://kodebase.us/#website",
          "url": "https://kodebase.us",
          "name": "KodeBase",
          "description": "Learn to build full-stack apps with AI, master prompt engineering, and access pro tools and a community of builders.",
          "publisher": { "@id": "https://kodebase.us/#organization" },
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://kodebase.us/Resources?search={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        },
        {
          "@type": "Person",
          "@id": "https://kodebase.us/#person",
          "name": "Will Kode",
          "url": "https://kodebase.us/About",
          "jobTitle": "Software Developer & Educator",
          "worksFor": { "@id": "https://kodebase.us/#organization" },
          "sameAs": [
            "https://x.com/iamwillkode",
            "https://www.youtube.com/@kodebaseofficial",
            "https://www.tiktok.com/@kodebase"
          ]
        }
      ]
    }} />
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <style>{`.container { max-width: 1300px !important; }`}</style>
      {showPreloader && <GlitchPreloader onComplete={handlePreloaderComplete} quick={!isFirstVisit} />}
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0e17]/95 backdrop-blur-md border-b border-gray-800/50">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png"
                alt="KodeBase"
                className="h-10 w-auto"
              />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8" ref={dropdownRef}>
              {navLinks.map((link) => (
                link.dropdown ? (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => {
                      clearTimeout(dropdownTimeoutRef.current);
                      setOpenDropdown(link.name);
                    }}
                    onMouseLeave={() => {
                      dropdownTimeoutRef.current = setTimeout(() => setOpenDropdown(null), 2000);
                    }}
                  >
                    <button
                      className="text-gray-300 hover:text-white transition-colors text-sm font-medium flex items-center gap-1 group"
                    >
                      {link.name}
                      <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === link.name ? 'rotate-180' : ''}`} />
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all group-hover:w-full"></span>
                    </button>
                    {openDropdown === link.name && (
                      <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-[#111827] border border-gray-700/80 rounded-xl shadow-2xl z-50 p-4 ${link.name === 'Learn' || link.name === 'Services' ? 'min-w-[540px]' : 'min-w-[420px]'}`}>
                        {link.name === 'Tools' && (
                          <div className="text-red-500 text-xs font-bold uppercase tracking-wider mb-3 px-3">All Tools are Free!</div>
                        )}
                        <div className="grid grid-cols-2 gap-1">
                          {link.dropdown.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.name}
                                to={item.href || createPageUrl(item.page)}
                                onClick={() => setOpenDropdown(null)}
                                className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-white/5 transition-colors group"
                              >
                                {Icon && (
                                  <div className="mt-0.5 w-8 h-8 rounded-lg bg-white/5 border border-gray-700/50 flex items-center justify-center shrink-0 group-hover:border-red-500/40 group-hover:bg-red-500/10 transition-colors">
                                    <Icon className="w-4 h-4 text-gray-400 group-hover:text-red-400 transition-colors" />
                                  </div>
                                )}
                                <div>
                                  <div className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors flex items-center gap-2">
                                    {item.name}
                                    {item.isNew && <span className="text-[10px] font-bold uppercase bg-red-500 text-white px-1.5 py-0.5 rounded-full leading-none">New</span>}
                                    {item.isB44 && <span className="text-[10px] font-bold uppercase bg-orange-500 text-white px-1.5 py-0.5 rounded-full leading-none">B44</span>}
                                  </div>
                                  {item.desc && <div className="text-xs text-gray-500 mt-0.5">{item.desc}</div>}
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                        {link.viewAllHref && (
                          <div className="mt-2 pt-3 border-t border-gray-700/50">
                            <Link
                              to={link.viewAllHref}
                              onClick={() => setOpenDropdown(null)}
                              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-400 hover:text-red-300 transition-colors group"
                            >
                              {link.viewAllLabel || 'View All'}
                              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                            </Link>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href || createPageUrl(link.page)}
                    className={`${link.highlight ? 'text-red-500 hover:text-red-400' : 'text-gray-300 hover:text-white'} transition-colors text-sm font-medium relative group`}
                  >
                    {link.name}
                    <span className={`absolute -bottom-1 left-0 w-0 h-0.5 ${link.highlight ? 'bg-red-400' : 'bg-red-500'} transition-all group-hover:w-full`}></span>
                  </Link>
                )
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className={`relative ${searchOpen ? 'w-64' : 'w-auto'} transition-all`}>
                {searchOpen ? (
                  <div className="flex items-center bg-[#1a2332] rounded-lg border border-gray-700 px-3">
                    <Search className="w-4 h-4 text-gray-500" />
                    <input 
                      type="text" 
                      placeholder="Search..."
                      className="bg-transparent border-none outline-none text-sm py-2 px-2 w-full text-white placeholder-gray-500"
                      autoFocus
                      onBlur={() => setSearchOpen(false)}
                    />
                  </div>
                ) : (
                  <button 
                    onClick={() => setSearchOpen(true)}
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Social Icons - Desktop */}
              <div className="hidden md:flex items-center gap-1">
                {/* TikTok */}
                  <a href="https://www.tiktok.com/@kodebase" target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-white transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                    </svg>
                  </a>
                  {/* YouTube */}
                  <a href="https://www.youtube.com/@kodebaseofficial" target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  </a>
                  {/* X (Twitter) */}
                  <a href="https://x.com/iamwillkode" target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  </a>
                  {/* Discord */}
                  <a href="https://discord.com/invite/cwEv93EwBA" target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-[#5865F2] transition-colors">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z"/>
                  </svg>
                </a>

              </div>

              {/* Sign In / Dashboard Button */}
              <div className="hidden md:flex items-center">
                {isLoggedIn ? (
                  <Link to={createPageUrl('Dashboard')}>
                    <Button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
                      Dashboard
                    </Button>
                  </Link>
                ) : (
                  <Button 
                    onClick={() => base44.auth.redirectToLogin()}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
                  >
                    Sign In
                  </Button>
                )}
              </div>

              {/* Mobile menu button */}
              <button 
                className="lg:hidden p-2 text-gray-400 hover:text-white transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0a0e17] border-t border-gray-800/50 max-h-[calc(100vh-5rem)] overflow-y-auto">
            <div className="container mx-auto px-6 py-4 space-y-3">
              {navLinks.map((link) => (
                link.dropdown ? (
                  <div key={link.name}>
                    <div className="py-2 text-gray-300 font-medium">{link.name}</div>
                    {link.dropdown.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.name}
                          to={item.href || createPageUrl(item.page)}
                          className="flex items-center gap-3 py-2 pl-4 text-gray-400 hover:text-white transition-colors"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {Icon && <Icon className="w-4 h-4 text-gray-500" />}
                          {item.name}
                        </Link>
                      );
                    })}
                    {link.viewAllHref && (
                      <Link
                        to={link.viewAllHref}
                        className="flex items-center gap-2 py-2 pl-4 text-sm text-red-400 hover:text-red-300 transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {link.viewAllLabel || 'View All'}
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href || createPageUrl(link.page)}
                    className="block py-2 text-gray-300 hover:text-white transition-colors font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                )
              ))}
              <div className="pt-4 border-t border-gray-800">
                    {isLoggedIn ? (
                      <Link to={createPageUrl('Dashboard')} className="block" onClick={() => setMobileMenuOpen(false)}>
                        <Button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium">
                          Dashboard
                        </Button>
                      </Link>
                    ) : (
                      <Button 
                        onClick={() => base44.auth.redirectToLogin()}
                        className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium"
                      >
                        Sign In
                      </Button>
                    )}
                  </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main content */}
      <main className="pt-20">
        {children}
      </main>

      {/* Feedback Button */}
      {isLoggedIn && <FeedbackModal user={user} />}

      {/* Footer */}
      <footer className="bg-[#080b12] border-t border-gray-800/50 pt-16 pb-8">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-4">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png"
                  alt="KodeBase"
                  className="h-10 w-auto"
                />
              </Link>
              <p className="text-gray-500 mb-6 max-w-sm">
                Where vibe coders come to learn how to build amazing apps with AI. Hosted by Will Kode, a 30-year developer.
              </p>
              <div className="flex items-center gap-3">
                <a href="https://www.tiktok.com/@kodebase" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#1a2332] rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </a>
                <a href="https://www.youtube.com/@kodebaseofficial" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#1a2332] rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-500/10 transition-all">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
                <a href="https://x.com/iamwillkode" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#1a2332] rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a href="https://discord.com/invite/cwEv93EwBA" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#1a2332] rounded-lg flex items-center justify-center text-gray-400 hover:text-[#5865F2] hover:bg-[#5865F2]/10 transition-all">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-bold text-white mb-4">Learn</h4>
              <ul className="space-y-2">
                <li><Link to="/Resources" className="text-gray-400 hover:text-white transition-colors text-sm">Blog</Link></li>
                <li><Link to="/Videos" className="text-gray-400 hover:text-white transition-colors text-sm">Videos</Link></li>
                <li><Link to="/Community" className="text-gray-400 hover:text-white transition-colors text-sm">Community</Link></li>
                <li><Link to="/About" className="text-gray-400 hover:text-white transition-colors text-sm">About</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Services</h4>
              <ul className="space-y-2">
                <li><Link to="/services/kode-sessions" className="text-gray-400 hover:text-white transition-colors text-sm">Kode Sessions</Link></li>
                <li><Link to="/services/er-service" className="text-gray-400 hover:text-white transition-colors text-sm">ER Service</Link></li>
                <li><Link to="/services/security-audit" className="text-gray-400 hover:text-white transition-colors text-sm">Security Audit</Link></li>
                <li><Link to="/services/sentinel-pro" className="text-gray-400 hover:text-white transition-colors text-sm">Sentinel Pro</Link></li>
                <li><Link to="/services/kodecare" className="text-gray-400 hover:text-white transition-colors text-sm">KodeCare</Link></li>
                <li><Link to="/services/go-to-market" className="text-gray-400 hover:text-white transition-colors text-sm">Go To Market</Link></li>
                <li><Link to="/services/hire-me" className="text-gray-400 hover:text-white transition-colors text-sm">Hire Me</Link></li>
              </ul>
            </div>

            <div>
            <h4 className="font-bold text-white mb-4">Tools</h4>
            <ul className="space-y-2">
              <li><Link to="/MVPMapper" className="text-gray-400 hover:text-white transition-colors text-sm">MVP Mapper</Link></li>
              <li><Link to="/CodeReview" className="text-gray-400 hover:text-white transition-colors text-sm">Code Review</Link></li>
              <li><Link to="/PromptAnalyzer" className="text-gray-400 hover:text-white transition-colors text-sm">Prompt Analyzer</Link></li>
              <li><Link to="/PromptEngine" className="text-gray-400 hover:text-white transition-colors text-sm">Prompt Engine</Link></li>
              <li><Link to="/APILibrary" className="text-gray-400 hover:text-white transition-colors text-sm">API Library</Link></li>
              <li><Link to="/Sentinel" className="text-gray-400 hover:text-white transition-colors text-sm">Sentinel</Link></li>
            </ul>
            </div>

            <div>
            <h4 className="font-bold text-white mb-4">Admin</h4>
            <ul className="space-y-2">
              <li><Link to="/crm" className="text-gray-400 hover:text-white transition-colors text-sm">CRM Dashboard</Link></li>
              <li><Link to="/opportunities" className="text-gray-400 hover:text-white transition-colors text-sm">Opportunities</Link></li>
            </ul>
            </div>
          </div>
        </div>

        {/* Subscribe Section */}
        <div className="pt-8 border-t border-gray-800/50">
          <div className="w-full lg:w-1/5">
            <h4 className="font-bold text-white mb-4">Subscribe</h4>
            <p className="text-gray-500 text-sm mb-4">Get the latest updates and news</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email"
                className="flex-1 bg-[#1a2332] border border-gray-700 rounded-lg px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
              />
              <Button className="bg-red-600 hover:bg-red-700 px-4 rounded-lg">
                <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-gray-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} KodeBase. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-600">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </footer>
    </div>
    </HelmetProvider>
  );
}